// Browser shim for json5 — falls back to standard JSON
export const parse = (s) => JSON.parse(s);
export const stringify = (o, r, s) => JSON.stringify(o, r, s);
export default { parse, stringify };
