---
summary: "CLI reference for `kai voicecall` (voice-call plugin command surface)"
read_when:
  - You use the voice-call plugin and want the CLI entry points
  - You want quick examples for `voicecall call|continue|status|tail|expose`
title: "voicecall"
---

# `kai voicecall`

`voicecall` is a plugin-provided command. It only appears if the voice-call plugin is installed and enabled.

Primary doc:

- Voice-call plugin: [Voice Call](/plugins/voice-call)

## Common commands

```bash
kai voicecall status --call-id <id>
kai voicecall call --to "+15555550123" --message "Hello" --mode notify
kai voicecall continue --call-id <id> --message "Any questions?"
kai voicecall end --call-id <id>
```

## Exposing webhooks (Tailscale)

```bash
kai voicecall expose --mode serve
kai voicecall expose --mode funnel
kai voicecall unexpose
```

Security note: only expose the webhook endpoint to networks you trust. Prefer Tailscale Serve over Funnel when possible.
