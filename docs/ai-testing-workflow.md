# Using Copilot with this Playwright project

## What is already here

This repository uses Playwright Test and TypeScript. Browser Page Objects live in `src/pages/`, specs are primarily in `tests/specs/`, and shared test data is in `tests/fixtures/`. `e2e/` is retained for the existing sample; put new specs in `tests/specs/`. The `api` Playwright project selects `api.*.spec.ts` files, while Chromium, Firefox, and WebKit run browser specs.

Copilot's repository rules are in `.github/copilot-instructions.md`. Task-specific procedures are in `.github/skills/`. Keep these concise and review their suggestions like any other code change.

## Setup

1. Install the project dependencies with `npm ci`.
2. Install the Playwright browsers with `npm run install:browsers`.
3. Optionally set `BASE_URL` for the browser target and `API_BASE_URL` for the practice site's API. Defaults are configured in Playwright and the API spec.
4. Run `npm run typecheck` and `npm run test:ci` to establish the local baseline. The CI selection excludes tests tagged `@live-site`, but still requires access to the configured public test sites.

## Ask Copilot for a bounded change

1. Describe one test behavior or failure and include the observed expected/actual result.
2. Ask Copilot to inspect the relevant spec, fixture, Page Object, and config before editing.
3. State boundaries explicitly, for example: “Add an isolated test for the login validation message. Use existing conventions, do not change unrelated Page Objects, and do not run `@live-site` tests.”
4. Review the diff for correct assertions, unique data, missing secrets, and accidental changes to test selection or CI.
5. Run the affected test and `npm run typecheck`; use `npm run test:ci` for the broader CI-compatible selection when appropriate.
6. Run `npm run test:live-site` only when intentionally exercising tests that write to public services. Review their effects and results yourself.

## VS Code Test Explorer

The `--grep-invert @live-site` filter belongs to the npm/CLI command; it is not automatically applied when Test Explorer directly runs a selected test. Selecting a browser/API project or an individual test can therefore run `@live-site` tests. The “Show browser” option only changes whether the browser is visible; it does not filter tests. Check the test tag before running it, and use `npm test` for the default filtered selection.

## Useful commands

| Purpose | Command |
| --- | --- |
| TypeScript check | `npm run typecheck` |
| CI-compatible Playwright selection | `npm run test:ci` |
| Default suite (excludes tests that write to public services) | `npm test` |
| All tests, including live-site writes | `npm run test:all` |
| Only tagged live-site tests | `npm run test:live-site` |
| One spec | `npx playwright test tests/specs/user.spec.ts` |
| One test by title | `npx playwright test -g "login"` |
| Open the HTML report | `npm run test:report` |

`@live-site` tests can create or update records on external services. They are intentionally excluded from `test:ci`; do not run them as an automatic first step. The CI-compatible selection also uses public read-only endpoints/pages, so it is not an offline-only suite.
