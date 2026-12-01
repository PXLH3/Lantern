# Rules for developing Lanterne

See README.md for the public scope. The vision, plan and open decisions live in the Lantern project on claude.ai, not in this repo. (The project was previously called "vibe-init"; the name "Lantern" vs "Lanterne" is still to be settled.)

## Framework
- Apache-2.0 license, public GitHub repository (personal repo), open source / open-core.
- Every new dependency must have a license compatible with Apache-2.0.
- Purely client side: the author hosts nothing, manages no accounts and stores no user data. Lanterne reads the user's data, locally.

## Constraints
- Strict TypeScript, Node, a single package. No monorepo.
- Few dependencies: justify any new dependency before adding it.
- DRY, KISS, YAGNI. No abstraction before the second real use case.
- Short files, one responsibility per module.
- The repo scan is local and deterministic, with no AI calls and no network.
- Markdown templates in `templates/<stack>/`, with a few simple variables.
- No backend, no accounts, no telemetry.
- The pack (text files + manifest) is the single source of truth. Do not introduce a second format or a database for the rules.
- API keys stay with the user (BYOK): never sent anywhere other than the chosen provider, never written to the pack or to logs.

## MVP scope
Stacks: Next.js/TypeScript, Python. Agents: Claude Code, Cursor (OpenRouter as BYOK only).
MVP goals (updated 2026-12-01), all local:
- multi-agent workflow (Architect -> Coder -> Reviewer);
- model routing;
- budgets: reading the limits and usage exposed by providers;
- team dashboards: reading the client's usage data, with no aggregation on the author's side.
Do not add anything outside this scope without agreement.

## Out of scope for now
SSO, backend and accounts, team sync via a central repo, MCP server, web interface for editing rules, catalog, social, monetization.
- Do not code them, and do not prepare abstractions, empty folders or dependencies for them (YAGNI).
- The pack format stays simple, readable file by file and described by the manifest, so that it can later be served by an MCP server or edited by a web interface.
- If a request touches on them, flag it and wait for agreement before acting.

## Tests
`vitest` on small example repos (Next, Python, empty). Any change to the scan adds a test case.

## Before coding
Propose the file plan and wait for validation. Do not duplicate existing logic: search first.
