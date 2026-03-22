import type { KaiConfig } from "./config.js";

export function ensurePluginAllowlisted(cfg: KaiConfig, pluginId: string): KaiConfig {
  const allow = cfg.plugins?.allow;
  if (!Array.isArray(allow) || allow.includes(pluginId)) {
    return cfg;
  }
  return {
    ...cfg,
    plugins: {
      ...cfg.plugins,
      allow: [...allow, pluginId],
    },
  };
}
