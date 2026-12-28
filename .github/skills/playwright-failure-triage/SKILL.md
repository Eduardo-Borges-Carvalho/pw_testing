---
name: playwright-failure-triage
description: Diagnose a Playwright failure in this repository from its report, trace, and relevant test code before proposing a minimal fix.
---

# Triage a Playwright failure

1. Identify the exact failed test, project/browser, retry number, and assertion or error from the test output.
2. Inspect the corresponding trace, screenshot, or HTML report when available; distinguish an application failure from a selector, timing, data, or environment issue.
3. Read the failed spec and only the Page Object, fixture, or configuration directly involved.
4. State the evidence and likely cause before editing. Do not rewrite a test to hide a real product failure or weaken its assertion without explaining why.
5. Make the smallest supported correction. Do not add fixed sleeps, silent fallbacks, broad catches, or retries as a substitute for diagnosis.
6. Run the failing test in isolation and the relevant typecheck/CI selection. Report the exact results and anything not verified.
7. Keep any live-site test opt-in; do not mutate public-service data while triaging unless the user explicitly directs it.
