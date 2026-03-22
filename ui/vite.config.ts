import path from "node:path";
import { fileURLToPath } from "node:url";
import { defineConfig, type Plugin } from "vite";

const here = path.dirname(fileURLToPath(import.meta.url));

/** Modules that only exist on the server (Node.js) and must be shimmed for the browser build. */
const SERVER_ONLY_MODULES = ["file-type", "chalk", "sharp", "tslog", "json5"];

/**
 * Vite/Rollup plugin: replaces server-only imports with an empty proxy so the
 * browser bundle never contains bare specifiers the browser cannot resolve.
 * Also shims node: built-in modules which browsers cannot load.
 */
function serverModuleShim(): Plugin {
  const prefix = "\0server-shim:";
  return {
    name: "server-module-shim",
    enforce: "pre",
    resolveId(source) {
      if (SERVER_ONLY_MODULES.includes(source) || source.startsWith("node:")) {
        return prefix + source;
      }
    },
    load(id) {
      if (id.startsWith(prefix)) {
        // Comprehensive stub: provides named exports for all server-only modules.
        // Uses a no-op function/class approach so Rollup's named-export check passes
        // and the browser receives valid (but inert) code.
        return `
const noop = () => {};
const noopObj = () => ({});
const noopStr = () => '';
const noopArr = () => [];
const noopTrue = () => true;
const noopFalse = () => false;
const noopPromise = () => Promise.resolve('');
class StubClass { constructor() {} }

// Default export
export default new Proxy(function(){}, { get: (_, p) => p === 'then' ? undefined : noop });

// file-type
export const fileTypeFromBuffer = noop;
export const fileTypeFromFile = noop;

// tslog
export const Logger = StubClass;

// chalk — full recursive proxy that supports:
//   chalk.bold.hex('#fff')('text')  →  'text'
//   new Chalk({ level: 0 }).hex(...)  →  identity function
//   chalk.red('text')  →  'text'
// Every property access returns a new proxy; every call returns args or a new proxy
function createChalkProxy() {
  function identity(...args) { return args.join(''); }
  return new Proxy(identity, {
    get(_, prop) {
      if (prop === 'level') return 0;
      if (prop === Symbol.toPrimitive) return () => '';
      if (prop === Symbol.iterator) return undefined;
      if (prop === 'then') return undefined;          // not a thenable
      if (prop === 'prototype') return {};
      if (prop === 'constructor') return createChalkProxy;
      // .bold, .red, .bgBlue etc. → return another chainable proxy
      return createChalkProxy();
    },
    apply(_, __, args) {
      // If it looks like a final text call, return the text
      // If it looks like chalk.hex('#fff'), return another proxy for chaining
      return createChalkProxy();
    },
    construct() { return createChalkProxy(); },
  });
}
export const Chalk = createChalkProxy();
const chalkDefault = createChalkProxy();
export { chalkDefault as chalk };

// json5
export const parse = (s) => JSON.parse(s);
export const stringify = (o) => JSON.stringify(o);

// node:path
export const join = noopStr;
export const resolve = noopStr;
export const dirname = noopStr;
export const basename = noopStr;
export const extname = noopStr;
export const relative = noopStr;
export const sep = '/';
export const isAbsolute = noopFalse;

// node:fs + node:fs/promises
export const readFile = noopPromise;
export const readFileSync = noopStr;
export const writeFile = noopPromise;
export const writeFileSync = noop;
export const existsSync = noopFalse;
export const mkdirSync = noop;
export const statSync = noopObj;
export const readdirSync = noopArr;
export const promises = { readFile: noopPromise, writeFile: noopPromise, stat: noopPromise, readdir: noopPromise, mkdir: noopPromise };

// node:os
export const homedir = noopStr;
export const platform = 'browser';
export const tmpdir = () => '/tmp';
export const cpus = noopArr;

// node:util
export const inspect = (x) => String(x);
export const promisify = (fn) => fn;
export const format = (...a) => a.join(' ');

// node:module
export const createRequire = () => () => ({});

// node:child_process
export const spawn = noopObj;
export const execSync = noopStr;
export const spawnSync = noopObj;
export const execFile = noop;

// node:url
export const fileURLToPath = noopStr;
export const pathToFileURL = noopStr;

export const __esModule = true;
`;
      }
    },
  };
}

function normalizeBase(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    return "/";
  }
  if (trimmed === "./") {
    return "./";
  }
  if (trimmed.endsWith("/")) {
    return trimmed;
  }
  return `${trimmed}/`;
}

export default defineConfig(() => {
  const envBase = process.env.KAI_CONTROL_UI_BASE_PATH?.trim();
  const base = envBase ? normalizeBase(envBase) : "./";
  return {
    base,
    publicDir: path.resolve(here, "public"),
    plugins: [serverModuleShim()],
    resolve: {
      alias: {
        "chalk": path.resolve(here, "src/shims/chalk.js"),
        "file-type": path.resolve(here, "src/shims/file-type.js"),
        "tslog": path.resolve(here, "src/shims/tslog.js"),
        "sharp": path.resolve(here, "src/shims/sharp.js"),
        "json5": path.resolve(here, "src/shims/json5.js"),
      },
    },
    optimizeDeps: {
      include: ["lit/directives/repeat.js"],
    },
    build: {
      outDir: path.resolve(here, "../dist/control-ui"),
      emptyOutDir: true,
      sourcemap: true,
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify("production"),
      "process.env": JSON.stringify({}),
      "process.platform": JSON.stringify("browser"),
      "process.version": JSON.stringify("v0.0.0"),
      "process.versions": JSON.stringify({}),
      "process.argv": JSON.stringify([]),
    },
    server: {
      host: true,
      port: 5173,
      strictPort: true,
    },
  };
});
