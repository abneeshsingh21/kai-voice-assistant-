import type { KaiConfig } from "../config/config.js";

export function applyOnboardingLocalWorkspaceConfig(
  baseConfig: KaiConfig,
  workspaceDir: string,
): KaiConfig {
  return {
    ...baseConfig,
    agents: {
      ...baseConfig.agents,
      defaults: {
        ...baseConfig.agents?.defaults,
        workspace: workspaceDir,
      },
    },
    gateway: {
      ...baseConfig.gateway,
      mode: "local",
    },
  };
}
