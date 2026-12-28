# Copilot instructions

This repository is a Playwright + TypeScript test project. Make small, reviewable changes and follow the existing structure:

- Put new browser and API specs in `tests/specs/`, using `*.spec.ts`. Keep the existing `e2e/` sample discoverable, but do not add new tests there.
- Put reusable Playwright Page Objects in `src/pages/`, shared helpers in `src/utils/`, and test-only data/factories in `tests/fixtures/`.
- Use Playwright's role, label, and test-id locators where possible, and web-first `expect` assertions. Avoid fixed sleeps and broad selector fallbacks.
- Make tests independently runnable. Use a unique synthetic fixture for created records; avoid shared mutable state or ordering dependencies except for an explicitly sequential lifecycle.
- Treat any test that writes to a public service as opt-in: tag it `@live-site`. Never delete or modify records that the test did not create.
- Remember that `@live-site` is a label, not a Test Explorer safety filter. VS Code can run a selected tagged test directly, regardless of the grep filter in an npm script.
- Keep credentials out of the repository. Read configuration from documented environment variables, and do not print secret values.
- Before editing, inspect the relevant spec, fixture, Page Object, and Playwright config. Do not overwrite unrelated working-tree changes.
- Validate the narrowest affected test first, then run `npm run typecheck` and `npm run test:ci` when feasible. Report commands that were not run and the actual outcome; do not claim a test passed based only on test discovery.
- A person reviews the diff and decides whether to run live-site tests. Do not add broad autonomous permissions or CI actions that mutate external services.
