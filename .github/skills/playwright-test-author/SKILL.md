---
name: playwright-test-author
description: Create or update isolated Playwright tests in this repository using its fixtures, Page Objects, tags, and validation commands.
---

# Author a Playwright test

1. Inspect the nearest related spec, its Page Object, `tests/fixtures/test-data.ts`, and `playwright.config.ts`.
2. Keep the change focused. Put new specs in `tests/specs/`; use `src/pages/` for reusable page interactions and `tests/fixtures/` for synthetic test data.
3. Use accessible locators and web-first assertions. Avoid fixed delays, test-order assumptions, hard-coded personal data, and shared mutable test state.
4. If a test creates, changes, or deletes data on a public service, tag it `@live-site`. Only clean up records created by that test. Never run a live-site test without the user's direction.
5. Add or adjust only focused checks for the behavior changed.
6. Run the affected test, then `npm run typecheck` and `npm run test:ci` if the change warrants them. Report exact commands and results, including any skipped check.
7. Summarize changed files, behavior, validation, and any remaining risk for human review.
