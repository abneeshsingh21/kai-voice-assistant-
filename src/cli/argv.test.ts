import { describe, expect, it } from "vitest";
import {
  buildParseArgv,
  getFlagValue,
  getCommandPath,
  getPrimaryCommand,
  getPositiveIntFlagValue,
  getVerboseFlag,
  hasHelpOrVersion,
  hasFlag,
  shouldMigrateState,
  shouldMigrateStateFromPath,
} from "./argv.js";

describe("argv helpers", () => {
  it("detects help/version flags", () => {
    expect(hasHelpOrVersion(["node", "kai", "--help"])).toBe(true);
    expect(hasHelpOrVersion(["node", "kai", "-V"])).toBe(true);
    expect(hasHelpOrVersion(["node", "kai", "status"])).toBe(false);
  });

  it("extracts command path ignoring flags and terminator", () => {
    expect(getCommandPath(["node", "kai", "status", "--json"], 2)).toEqual(["status"]);
    expect(getCommandPath(["node", "kai", "agents", "list"], 2)).toEqual(["agents", "list"]);
    expect(getCommandPath(["node", "kai", "status", "--", "ignored"], 2)).toEqual(["status"]);
  });

  it("returns primary command", () => {
    expect(getPrimaryCommand(["node", "kai", "agents", "list"])).toBe("agents");
    expect(getPrimaryCommand(["node", "kai"])).toBeNull();
  });

  it("parses boolean flags and ignores terminator", () => {
    expect(hasFlag(["node", "kai", "status", "--json"], "--json")).toBe(true);
    expect(hasFlag(["node", "kai", "--", "--json"], "--json")).toBe(false);
  });

  it("extracts flag values with equals and missing values", () => {
    expect(getFlagValue(["node", "kai", "status", "--timeout", "5000"], "--timeout")).toBe(
      "5000",
    );
    expect(getFlagValue(["node", "kai", "status", "--timeout=2500"], "--timeout")).toBe(
      "2500",
    );
    expect(getFlagValue(["node", "kai", "status", "--timeout"], "--timeout")).toBeNull();
    expect(getFlagValue(["node", "kai", "status", "--timeout", "--json"], "--timeout")).toBe(
      null,
    );
    expect(getFlagValue(["node", "kai", "--", "--timeout=99"], "--timeout")).toBeUndefined();
  });

  it("parses verbose flags", () => {
    expect(getVerboseFlag(["node", "kai", "status", "--verbose"])).toBe(true);
    expect(getVerboseFlag(["node", "kai", "status", "--debug"])).toBe(false);
    expect(getVerboseFlag(["node", "kai", "status", "--debug"], { includeDebug: true })).toBe(
      true,
    );
  });

  it("parses positive integer flag values", () => {
    expect(getPositiveIntFlagValue(["node", "kai", "status"], "--timeout")).toBeUndefined();
    expect(
      getPositiveIntFlagValue(["node", "kai", "status", "--timeout"], "--timeout"),
    ).toBeNull();
    expect(
      getPositiveIntFlagValue(["node", "kai", "status", "--timeout", "5000"], "--timeout"),
    ).toBe(5000);
    expect(
      getPositiveIntFlagValue(["node", "kai", "status", "--timeout", "nope"], "--timeout"),
    ).toBeUndefined();
  });

  it("builds parse argv from raw args", () => {
    const nodeArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node", "kai", "status"],
    });
    expect(nodeArgv).toEqual(["node", "kai", "status"]);

    const versionedNodeArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node-22", "kai", "status"],
    });
    expect(versionedNodeArgv).toEqual(["node-22", "kai", "status"]);

    const versionedNodeWindowsArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node-22.2.0.exe", "kai", "status"],
    });
    expect(versionedNodeWindowsArgv).toEqual(["node-22.2.0.exe", "kai", "status"]);

    const versionedNodePatchlessArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node-22.2", "kai", "status"],
    });
    expect(versionedNodePatchlessArgv).toEqual(["node-22.2", "kai", "status"]);

    const versionedNodeWindowsPatchlessArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node-22.2.exe", "kai", "status"],
    });
    expect(versionedNodeWindowsPatchlessArgv).toEqual(["node-22.2.exe", "kai", "status"]);

    const versionedNodeWithPathArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["/usr/bin/node-22.2.0", "kai", "status"],
    });
    expect(versionedNodeWithPathArgv).toEqual(["/usr/bin/node-22.2.0", "kai", "status"]);

    const nodejsArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["nodejs", "kai", "status"],
    });
    expect(nodejsArgv).toEqual(["nodejs", "kai", "status"]);

    const nonVersionedNodeArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["node-dev", "kai", "status"],
    });
    expect(nonVersionedNodeArgv).toEqual(["node", "kai", "node-dev", "kai", "status"]);

    const directArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["kai", "status"],
    });
    expect(directArgv).toEqual(["node", "kai", "status"]);

    const bunArgv = buildParseArgv({
      programName: "kai",
      rawArgs: ["bun", "src/entry.ts", "status"],
    });
    expect(bunArgv).toEqual(["bun", "src/entry.ts", "status"]);
  });

  it("builds parse argv from fallback args", () => {
    const fallbackArgv = buildParseArgv({
      programName: "kai",
      fallbackArgv: ["status"],
    });
    expect(fallbackArgv).toEqual(["node", "kai", "status"]);
  });

  it("decides when to migrate state", () => {
    expect(shouldMigrateState(["node", "kai", "status"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "health"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "sessions"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "config", "get", "update"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "config", "unset", "update"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "models", "list"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "models", "status"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "memory", "status"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "agent", "--message", "hi"])).toBe(false);
    expect(shouldMigrateState(["node", "kai", "agents", "list"])).toBe(true);
    expect(shouldMigrateState(["node", "kai", "message", "send"])).toBe(true);
  });

  it("reuses command path for migrate state decisions", () => {
    expect(shouldMigrateStateFromPath(["status"])).toBe(false);
    expect(shouldMigrateStateFromPath(["config", "get"])).toBe(false);
    expect(shouldMigrateStateFromPath(["models", "status"])).toBe(false);
    expect(shouldMigrateStateFromPath(["agents", "list"])).toBe(true);
  });
});
