import { describe, expect, it } from "vitest";
import { resolveIrcInboundTarget } from "./monitor.js";

describe("irc monitor inbound target", () => {
  it("keeps channel target for group messages", () => {
    expect(
      resolveIrcInboundTarget({
        target: "#kai",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: true,
      target: "#kai",
      rawTarget: "#kai",
    });
  });

  it("maps DM target to sender nick and preserves raw target", () => {
    expect(
      resolveIrcInboundTarget({
        target: "kai-bot",
        senderNick: "alice",
      }),
    ).toEqual({
      isGroup: false,
      target: "alice",
      rawTarget: "kai-bot",
    });
  });

  it("falls back to raw target when sender nick is empty", () => {
    expect(
      resolveIrcInboundTarget({
        target: "kai-bot",
        senderNick: " ",
      }),
    ).toEqual({
      isGroup: false,
      target: "kai-bot",
      rawTarget: "kai-bot",
    });
  });
});
