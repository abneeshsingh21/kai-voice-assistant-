import type {
  AnyAgentTool,
  KaiPluginApi,
  KaiPluginToolFactory,
} from "../../src/plugins/types.js";
import { createLobsterTool } from "./src/lobster-tool.js";

export default function register(api: KaiPluginApi) {
  api.registerTool(
    ((ctx) => {
      if (ctx.sandboxed) {
        return null;
      }
      return createLobsterTool(api) as AnyAgentTool;
    }) as KaiPluginToolFactory,
    { optional: true },
  );
}
