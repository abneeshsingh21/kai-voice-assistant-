import path from "node:path";
import { describe, expect, it } from "vitest";
import { formatCliCommand } from "./command-format.js";
import { applyCliProfileEnv, parseCliProfileArgs } from "./profile.js";

describe("parseCliProfileArgs", () => {
  it("leaves gateway --dev for subcommands", () => {
    const res = parseCliProfileArgs([
      "node",
      "kai",
      "gateway",
      "--dev",
      "--allow-unconfigured",
    ]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBeNull();
    expect(res.argv).toEqual(["node", "kai", "gateway", "--dev", "--allow-unconfigured"]);
  });

  it("still accepts global --dev before subcommand", () => {
    const res = parseCliProfileArgs(["node", "kai", "--dev", "gateway"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("dev");
    expect(res.argv).toEqual(["node", "kai", "gateway"]);
  });

  it("parses --profile value and strips it", () => {
    const res = parseCliProfileArgs(["node", "kai", "--profile", "work", "status"]);
    if (!res.ok) {
      throw new Error(res.error);
    }
    expect(res.profile).toBe("work");
    expect(res.argv).toEqual(["node", "kai", "status"]);
  });

  it("rejects missing profile value", () => {
    const res = parseCliProfileArgs(["node", "kai", "--profile"]);
    expect(res.ok).toBe(false);
  });

  it("rejects combining --dev with --profile (dev first)", () => {
    const res = parseCliProfileArgs(["node", "kai", "--dev", "--profile", "work", "status"]);
    expect(res.ok).toBe(false);
  });

  it("rejects combining --dev with --profile (profile first)", () => {
    const res = parseCliProfileArgs(["node", "kai", "--profile", "work", "--dev", "status"]);
    expect(res.ok).toBe(false);
  });
});

describe("applyCliProfileEnv", () => {
  it("fills env defaults for dev profile", () => {
    const env: Record<string, string | undefined> = {};
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    const expectedStateDir = path.join(path.resolve("/home/peter"), ".kai-dev");
    expect(env.KAI_PROFILE).toBe("dev");
    expect(env.KAI_STATE_DIR).toBe(expectedStateDir);
    expect(env.KAI_CONFIG_PATH).toBe(path.join(expectedStateDir, "kai.json"));
    expect(env.KAI_GATEWAY_PORT).toBe("19001");
  });

  it("does not override explicit env values", () => {
    const env: Record<string, string | undefined> = {
      KAI_STATE_DIR: "/custom",
      KAI_GATEWAY_PORT: "19099",
    };
    applyCliProfileEnv({
      profile: "dev",
      env,
      homedir: () => "/home/peter",
    });
    expect(env.KAI_STATE_DIR).toBe("/custom");
    expect(env.KAI_GATEWAY_PORT).toBe("19099");
    expect(env.KAI_CONFIG_PATH).toBe(path.join("/custom", "kai.json"));
  });

  it("uses KAI_HOME when deriving profile state dir", () => {
    const env: Record<string, string | undefined> = {
      KAI_HOME: "/srv/kai-home",
      HOME: "/home/other",
    };
    applyCliProfileEnv({
      profile: "work",
      env,
      homedir: () => "/home/fallback",
    });

    const resolvedHome = path.resolve("/srv/kai-home");
    expect(env.KAI_STATE_DIR).toBe(path.join(resolvedHome, ".kai-work"));
    expect(env.KAI_CONFIG_PATH).toBe(
      path.join(resolvedHome, ".kai-work", "kai.json"),
    );
  });
});

describe("formatCliCommand", () => {
  it("returns command unchanged when no profile is set", () => {
    expect(formatCliCommand("kai doctor --fix", {})).toBe("kai doctor --fix");
  });

  it("returns command unchanged when profile is default", () => {
    expect(formatCliCommand("kai doctor --fix", { KAI_PROFILE: "default" })).toBe(
      "kai doctor --fix",
    );
  });

  it("returns command unchanged when profile is Default (case-insensitive)", () => {
    expect(formatCliCommand("kai doctor --fix", { KAI_PROFILE: "Default" })).toBe(
      "kai doctor --fix",
    );
  });

  it("returns command unchanged when profile is invalid", () => {
    expect(formatCliCommand("kai doctor --fix", { KAI_PROFILE: "bad profile" })).toBe(
      "kai doctor --fix",
    );
  });

  it("returns command unchanged when --profile is already present", () => {
    expect(
      formatCliCommand("kai --profile work doctor --fix", { KAI_PROFILE: "work" }),
    ).toBe("kai --profile work doctor --fix");
  });

  it("returns command unchanged when --dev is already present", () => {
    expect(formatCliCommand("kai --dev doctor", { KAI_PROFILE: "dev" })).toBe(
      "kai --dev doctor",
    );
  });

  it("inserts --profile flag when profile is set", () => {
    expect(formatCliCommand("kai doctor --fix", { KAI_PROFILE: "work" })).toBe(
      "kai --profile work doctor --fix",
    );
  });

  it("trims whitespace from profile", () => {
    expect(formatCliCommand("kai doctor --fix", { KAI_PROFILE: "  jbkai  " })).toBe(
      "kai --profile jbkai doctor --fix",
    );
  });

  it("handles command with no args after kai", () => {
    expect(formatCliCommand("kai", { KAI_PROFILE: "test" })).toBe(
      "kai --profile test",
    );
  });

  it("handles pnpm wrapper", () => {
    expect(formatCliCommand("pnpm kai doctor", { KAI_PROFILE: "work" })).toBe(
      "pnpm kai --profile work doctor",
    );
  });
});
