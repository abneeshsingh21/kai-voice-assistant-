# ⚡ Kai — Personal AI Assistant

**By Abneesh Singh**

Kai is a personal AI assistant you run on your own devices. It answers you on the channels you already use (WhatsApp, Telegram, Slack, Discord, Google Chat, Signal, iMessage, Microsoft Teams, WebChat). It can speak and listen on macOS/iOS/Android, and can render a live Canvas you control.

## Quick Start

```bash
npm install -g kai@latest
kai onboard --install-daemon
```

## Features

- **Multi-Channel Inbox** — WhatsApp, Telegram, Slack, Discord, Signal, iMessage, MS Teams, WebChat
- **Voice Support** — Voice Wake + Talk Mode on macOS, iOS, Android
- **Local-First Gateway** — Your data stays on your machine
- **Browser Control** — Automated web browsing via Playwright
- **Skills Platform** — Extensible with bundled and workspace skills
- **Plugin System** — Rich plugin API for custom extensions
- **Multi-Model Support** — Anthropic Claude, OpenAI, Google Gemini, Ollama, and more

## Development

```bash
pnpm install
pnpm build
pnpm kai onboard --install-daemon
pnpm gateway:watch
```

## License

**Proprietary** — Copyright (c) 2026 Abneesh Singh. All rights reserved.
This software is not open source. Unauthorized copying, modification, or distribution is prohibited.
