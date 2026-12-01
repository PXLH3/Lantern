# Security Policy

Lanterne reads code repositories and works with API keys that users provide themselves (BYOK). Security is taken seriously.

## Reporting a vulnerability

**Please do not report vulnerabilities in a public issue.**

Use GitHub's private reporting:
[Report a vulnerability](https://github.com/PXLH3/Lantern/security/advisories/new)
(the repository's *Security* tab, then *Report a vulnerability*).

If possible, include:
- the Lanterne version, Node version and operating system;
- steps to reproduce the problem;
- the impact you observed.

## What to expect

Lanterne is maintained by a single person. Targets, not contractual commitments:
- acknowledgement within 7 days;
- initial assessment within 14 days;
- a fix and a published security advisory once the issue is confirmed, crediting you if you wish.

## Supported versions

Only the latest published release receives security fixes.

## In scope

- API keys leaked into, or written to, the generated pack, logs, or a file of the scanned repository;
- command execution or writes outside the intended folder (injection, path traversal) during scanning or generation;
- user data sent anywhere other than the provider the user chose;
- supply-chain compromise (dependencies, npm publishing).

## Out of scope

- Vulnerabilities in coding agents or model providers themselves (Claude Code, Cursor, OpenRouter, etc.): please report those to their vendors.
- Issues that already require full access to the user's machine.
