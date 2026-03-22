---
summary: "CLI reference for `kai logs` (tail gateway logs via RPC)"
read_when:
  - You need to tail Gateway logs remotely (without SSH)
  - You want JSON log lines for tooling
title: "logs"
---

# `kai logs`

Tail Gateway file logs over RPC (works in remote mode).

Related:

- Logging overview: [Logging](/logging)

## Examples

```bash
kai logs
kai logs --follow
kai logs --json
kai logs --limit 500
kai logs --local-time
kai logs --follow --local-time
```

Use `--local-time` to render timestamps in your local timezone.
