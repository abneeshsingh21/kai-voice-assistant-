---
summary: "CLI reference for `kai browser` (profiles, tabs, actions, extension relay)"
read_when:
  - You use `kai browser` and want examples for common tasks
  - You want to control a browser running on another machine via a node host
  - You want to use the Chrome extension relay (attach/detach via toolbar button)
title: "browser"
---

# `kai browser`

Manage Kai’s browser control server and run browser actions (tabs, snapshots, screenshots, navigation, clicks, typing).

Related:

- Browser tool + API: [Browser tool](/tools/browser)
- Chrome extension relay: [Chrome extension](/tools/chrome-extension)

## Common flags

- `--url <gatewayWsUrl>`: Gateway WebSocket URL (defaults to config).
- `--token <token>`: Gateway token (if required).
- `--timeout <ms>`: request timeout (ms).
- `--browser-profile <name>`: choose a browser profile (default from config).
- `--json`: machine-readable output (where supported).

## Quick start (local)

```bash
kai browser --browser-profile chrome tabs
kai browser --browser-profile kai start
kai browser --browser-profile kai open https://example.com
kai browser --browser-profile kai snapshot
```

## Profiles

Profiles are named browser routing configs. In practice:

- `kai`: launches/attaches to a dedicated Kai-managed Chrome instance (isolated user data dir).
- `chrome`: controls your existing Chrome tab(s) via the Chrome extension relay.

```bash
kai browser profiles
kai browser create-profile --name work --color "#FF5A36"
kai browser delete-profile --name work
```

Use a specific profile:

```bash
kai browser --browser-profile work tabs
```

## Tabs

```bash
kai browser tabs
kai browser open https://docs.kai.ai
kai browser focus <targetId>
kai browser close <targetId>
```

## Snapshot / screenshot / actions

Snapshot:

```bash
kai browser snapshot
```

Screenshot:

```bash
kai browser screenshot
```

Navigate/click/type (ref-based UI automation):

```bash
kai browser navigate https://example.com
kai browser click <ref>
kai browser type <ref> "hello"
```

## Chrome extension relay (attach via toolbar button)

This mode lets the agent control an existing Chrome tab that you attach manually (it does not auto-attach).

Install the unpacked extension to a stable path:

```bash
kai browser extension install
kai browser extension path
```

Then Chrome → `chrome://extensions` → enable “Developer mode” → “Load unpacked” → select the printed folder.

Full guide: [Chrome extension](/tools/chrome-extension)

## Remote browser control (node host proxy)

If the Gateway runs on a different machine than the browser, run a **node host** on the machine that has Chrome/Brave/Edge/Chromium. The Gateway will proxy browser actions to that node (no separate browser control server required).

Use `gateway.nodes.browser.mode` to control auto-routing and `gateway.nodes.browser.node` to pin a specific node if multiple are connected.

Security + remote setup: [Browser tool](/tools/browser), [Remote access](/gateway/remote), [Tailscale](/gateway/tailscale), [Security](/gateway/security)
