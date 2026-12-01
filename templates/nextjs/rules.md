# Rules for {{projectName}} (Next.js / TypeScript)

## Principles
- KISS: write the simplest code that works. No abstraction before the second real use case.
- DRY: search the codebase before writing a helper, component or hook. Reuse what exists.
- YAGNI: build only what the current task asks for. No speculative options, flags or layers.

## Structure
- Follow the App Router layout already in `app/`. One route per folder.
- Server Components by default. Add `"use client"` only for state, effects or browser APIs.
- Shared UI goes in `components/`, shared logic in `lib/`. Do not create new top-level folders without asking.
- Short files, one responsibility each.

## TypeScript
- Strict types. No `any`; prefer `unknown` and narrow it.
- Validate external data (requests, env, API responses) at the boundary.

## Dependencies
- Do not add a dependency if the platform or an existing one already covers the need. Justify every new one.

## Workflow
- Before a change that touches more than one file, state the plan in a few lines.
- Run lint, typecheck and tests before declaring a task done.
