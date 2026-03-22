import type { KaiPluginApi } from "kai/plugin-sdk";
import { emptyPluginConfigSchema } from "kai/plugin-sdk";
import { createDiagnosticsOtelService } from "./src/service.js";

const plugin = {
  id: "diagnostics-otel",
  name: "Diagnostics OpenTelemetry",
  description: "Export diagnostics events to OpenTelemetry",
  configSchema: emptyPluginConfigSchema(),
  register(api: KaiPluginApi) {
    api.registerService(createDiagnosticsOtelService());
  },
};

export default plugin;
