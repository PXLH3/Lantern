# Rules for {{projectName}} (Python)

## Principles
- KISS: write the simplest code that works. No abstraction before the second real use case.
- DRY: search the codebase before writing a helper. Reuse what exists.
- YAGNI: build only what the current task asks for. No speculative options, flags or layers.

## Structure
- Keep the existing package layout. Do not create new top-level packages without asking.
- Short modules, one responsibility each. Functions over classes unless state is needed.
- For FastAPI: routes stay thin, logic lives in plain functions that can be tested without the app.

## Code
- Type hints on every public function. Prefer the standard library.
- Validate external data (requests, env, files) at the boundary, e.g. with Pydantic models.
- No bare `except:`. Catch the specific exception you can handle.

## Dependencies
- Do not add a dependency if the standard library or an existing one already covers the need. Justify every new one.

## Workflow
- Before a change that touches more than one file, state the plan in a few lines.
- Run the linter and tests before declaring a task done.
