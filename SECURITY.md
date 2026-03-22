# Security Policy — Kai

**Author:** Abneesh Singh  
**License:** Proprietary — All Rights Reserved

---

## Reporting a Vulnerability

If you discover a security vulnerability in Kai, please report it privately and responsibly.

**Contact:** Abneesh Singh — abneeshsingh@gmail.com

Do **not** open public issues for security vulnerabilities.

---

## Security Architecture

### Communication Security

- All gateway connections use **TLS encryption** by default
- Device pairing uses **cryptographic pairing codes**
- Gateway tokens are stored in **encrypted secure storage** (EncryptedSharedPreferences on Android, Keychain on macOS/iOS)

### Input Handling

- Kai connects to real messaging surfaces. **Treat all inbound DMs as untrusted input**
- DM pairing is enabled by default — unknown senders receive a pairing code
- Public inbound DMs require **explicit opt-in**
- All user inputs are sanitized before processing

### Voice Wake Security

- Voice recognition runs **fully on-device** — no audio is sent to external servers
- Wake word detection uses local speech recognition APIs
- Default wake phrase: **"Hey Kai"**

### Execution Security

- Command execution follows a **configurable approval policy**
- Three approval modes: strict (always ask), balanced, and permissive
- Run `kai doctor` to check for security misconfigurations

### Data Privacy

- No telemetry or analytics data is collected
- All credentials are stored locally in encrypted storage
- OAuth tokens follow standard secure token lifecycle

---

## Security Best Practices

1. **Keep Kai updated** — always run the latest version
2. **Use TLS** — ensure gateway connections use encrypted transport
3. **Review execution policies** — configure approval mode appropriate for your use case
4. **Audit paired devices** — periodically review connected nodes
5. **Run `kai doctor`** — check for misconfigurations regularly

---

## Scope

This security policy applies to the Kai core application and its official extensions. Third-party extensions are not covered.
