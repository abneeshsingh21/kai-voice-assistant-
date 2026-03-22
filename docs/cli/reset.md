---
summary: "CLI reference for `kai reset` (reset local state/config)"
read_when:
  - You want to wipe local state while keeping the CLI installed
  - You want a dry-run of what would be removed
title: "reset"
---

# `kai reset`

Reset local config/state (keeps the CLI installed).

```bash
kai reset
kai reset --dry-run
kai reset --scope config+creds+sessions --yes --non-interactive
```
