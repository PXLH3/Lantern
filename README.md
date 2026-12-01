# Lanterne

Lanterne is an open source CLI that scans your repo and generates a context "pack" (rules, skills, config) for your coding agent. The goal is an agent that spends fewer tokens and writes cleaner code: less duplication, less over-engineering. No setup knowledge required.

Lanterne runs entirely on your machine. There is no backend, no account and no telemetry. You bring your own API keys (BYOK).

> **Status: early development.** Nothing is published on npm yet. The commands below describe the target usage.

## Usage

In any repo, existing or empty:

```sh
npx lanterne init
```

1. **Local scan**: Lanterne detects your stack, structure, dependencies and existing conventions. This step makes no AI calls and no network requests.
2. **Agent choice**: you pick the coding agent you use.
3. **Pack generation**: Lanterne writes the pack in the format your agent reads (`CLAUDE.md`, `.cursorrules`, …).

A pack is a folder of plain text files: rules (DRY, KISS, YAGNI, structure), reusable skills and prompts, optional config, and a manifest. You can read and edit every file.

## Supported

| | MVP |
|---|---|
| Stacks | Next.js / TypeScript, Python (FastAPI, scripts) |
| Agents | Claude Code, Cursor |
| Model providers | OpenRouter or direct providers, with your own keys |

## Coming next

Planned for the first version, all running locally:

- **Multi-agent workflow**: `plan` then `build`, with an Architect, a Coder and a Reviewer.
- **Model routing** between large and fast models.
- **Budgets**: shows the limits and usage your providers already expose.
- **Team dashboards**: built from your own usage data. Nothing is aggregated on our side.

## Not supported

- Other stacks and agents beyond those listed above.
- Hosted features: accounts, SSO, backend, cloud sync.
- An MCP server or a web interface for editing rules.
- Paid tokens: Lanterne never pays for or proxies model usage.

## Security

Your API keys are only ever sent to the provider you choose. They are never written to the pack or to logs.

To report a vulnerability, **do not open a public issue**. See [SECURITY.md](SECURITY.md).

## Contributing

Contributions are welcome, especially packs for new stacks.

- Open an issue to discuss a change before starting large work.
- Keep it simple: strict TypeScript, few dependencies, short single-purpose modules.
- Any new dependency must have a license compatible with Apache-2.0.
- Any change to the scan comes with a test case (`vitest`, on small example repos).

Contributor rules are detailed in [CLAUDE.md](CLAUDE.md).

## License

[Apache-2.0](LICENSE). The name Lanterne is not covered by the license.
