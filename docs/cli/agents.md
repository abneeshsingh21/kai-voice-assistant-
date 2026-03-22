---
summary: "CLI reference for `kai agents` (list/add/delete/set identity)"
read_when:
  - You want multiple isolated agents (workspaces + routing + auth)
title: "agents"
---

# `kai agents`

Manage isolated agents (workspaces + auth + routing).

Related:

- Multi-agent routing: [Multi-Agent Routing](/concepts/multi-agent)
- Agent workspace: [Agent workspace](/concepts/agent-workspace)

## Examples

```bash
kai agents list
kai agents add work --workspace ~/.kai/workspace-work
kai agents set-identity --workspace ~/.kai/workspace --from-identity
kai agents set-identity --agent main --avatar avatars/kai.png
kai agents delete work
```

## Identity files

Each agent workspace can include an `IDENTITY.md` at the workspace root:

- Example path: `~/.kai/workspace/IDENTITY.md`
- `set-identity --from-identity` reads from the workspace root (or an explicit `--identity-file`)

Avatar paths resolve relative to the workspace root.

## Set identity

`set-identity` writes fields into `agents.list[].identity`:

- `name`
- `theme`
- `emoji`
- `avatar` (workspace-relative path, http(s) URL, or data URI)

Load from `IDENTITY.md`:

```bash
kai agents set-identity --workspace ~/.kai/workspace --from-identity
```

Override fields explicitly:

```bash
kai agents set-identity --agent main --name "Kai" --emoji "🦞" --avatar avatars/kai.png
```

Config sample:

```json5
{
  agents: {
    list: [
      {
        id: "main",
        identity: {
          name: "Kai",
          theme: "space lobster",
          emoji: "🦞",
          avatar: "avatars/kai.png",
        },
      },
    ],
  },
}
```
