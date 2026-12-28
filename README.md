# Playwright + TypeScript Automation Project

A modern end-to-end testing framework using Playwright and TypeScript for robust web application testing.

## 🚀 Features

- **Playwright** - Fast, reliable, and cross-browser testing
- **TypeScript** - Type-safe development with excellent IDE support
- **Page Object Model** - Clean, maintainable test architecture
- **Cross-browser Testing** - Chrome, Firefox, Safari, and mobile browsers
- **Parallel Execution** - Fast test execution with parallel runs
- **Rich Reporting** - HTML, JSON, and JUnit reports
- **Screenshots & Videos** - Automatic capture on failures
- **Trace Viewer** - Detailed debugging with Playwright's trace viewer

## 📁 Project Structure

```
├── src/
│   ├── pages/           # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── HomePage.ts
│   │   └── LoginPage.ts
│   └── utils/           # Utility functions and helpers
│       └── helpers.ts
├── tests/
│   ├── fixtures/        # Test data and fixtures
│   │   └── test-data.ts
│   └── specs/           # Test specifications
│       ├── example.spec.ts
│       └── smoke.spec.ts
├── playwright.config.ts # Playwright configuration
├── tsconfig.json        # TypeScript configuration
└── package.json         # Dependencies and scripts
```

## 🛠️ Setup Instructions

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn package manager

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Install Playwright browsers:**
   ```bash
   npm run install:browsers
   ```

3. **Verify installation:**
   ```bash
   npm test
   ```

## 🧪 Running Tests

### Basic Commands

```bash
# Run the default suite (excludes tests that write to public services)
npm test

# Run all tests, including @live-site tests
npm run test:all

# Run the CI-compatible selection (excludes tests that write to public sites)
npm run test:ci

# Check TypeScript
npm run typecheck

# Run tests that write to public practice services
npm run test:live-site

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests with UI mode
npm run test:ui

# Run tests in debug mode
npm run test:debug

# Generate test report
npm run test:report
```

### Advanced Commands

```bash
# Run specific test file
npx playwright test tests/specs/example.spec.ts

# Run tests for specific browser
npx playwright test --project=chromium

# Run tests in parallel
npx playwright test --workers=4

# Run tests with specific tags
npx playwright test --grep="smoke"
```

## 📝 Writing Tests

### Page Object Model

Create page objects in `src/pages/` directory:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class YourPage extends BasePage {
  readonly element: Locator;

  constructor(page: Page) {
    super(page);
    this.element = page.locator('selector');
  }

  async performAction(): Promise<void> {
    await this.clickElement(this.element);
  }
}
```

### Test Structure

Create test files in `tests/specs/` directory:

```typescript
import { test, expect } from '@playwright/test';
import { YourPage } from '../../src/pages/YourPage';

test.describe('Your Test Suite', () => {
  test('should perform specific action', async ({ page }) => {
    const yourPage = new YourPage(page);
    
    await yourPage.navigateTo('https://example.com');
    await yourPage.performAction();
    
    await expect(page.locator('success-message')).toBeVisible();
  });
});
```

## ⚙️ Configuration

### Playwright Configuration

Edit `playwright.config.ts` to customize:

- **Browsers**: Add/remove browser projects
- **Base URL**: Set default base URL for tests
- **Timeouts**: Configure test and action timeouts
- **Retries**: Set retry behavior
- **Parallelism**: Configure parallel execution
- **Reporting**: Customize test reports

Tests tagged `@live-site` create or update records on public practice services.
The default test commands and GitHub Actions exclude them. Run them locally with
`npm run test:live-site` only when intentionally exercising those writes; browser
tests may still be blocked by the site's security checks.

## Copilot workflow

See [docs/ai-testing-workflow.md](docs/ai-testing-workflow.md) for the repository's Copilot instructions, skills, safe test workflow, and validation commands.

### TypeScript Configuration

Edit `tsconfig.json` to customize:

- **Target**: ES version for compilation
- **Paths**: Module resolution paths
- **Strict Mode**: TypeScript strict settings

## 🔧 Utilities

### Test Helpers

Use the `TestHelpers` class for common operations:

```typescript
import { TestHelpers } from '../../src/utils/helpers';

// Wait for network idle
await TestHelpers.waitForNetworkIdle(page);

// Generate random data
const randomEmail = await TestHelpers.getRandomEmail();

// Take full page screenshot
await TestHelpers.takeFullPageScreenshot(page, 'test-screenshot');
```

### Test Data

Store test data in `tests/fixtures/test-data.ts`:

```typescript
export const testData = {
  users: {
    validUser: {
      email: 'test@example.com',
      password: 'password123'
    }
  },
  urls: {
    homePage: 'https://example.com'
  }
};
```

## 📊 Reporting

### HTML Report

After running tests, view the HTML report:

```bash
npm run test:report
```

### JSON Report

Test results are saved in `test-results/results.json` for CI/CD integration.

### JUnit Report

Test results are saved in `test-results/results.xml` for CI/CD systems.

## 🐛 Debugging

### Trace Viewer

Enable trace collection in `playwright.config.ts`:

```typescript
use: {
  trace: 'on-first-retry',
}
```

View traces:

```bash
npx playwright show-trace test-results/trace.zip
```

### Debug Mode

Run tests in debug mode:

```bash
npm run test:debug
```

### Screenshots & Videos

Screenshots and videos are automatically captured on test failures and saved in the `test-results/` directory.

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    - uses: actions/setup-node@v3
      with:
        node-version: '18'
    - name: Install dependencies
      run: npm ci
    - name: Install Playwright Browsers
      run: npx playwright install --with-deps
    - name: Run Playwright tests
      run: npx playwright test --grep-invert @live-site
    - uses: actions/upload-artifact@v3
      if: always()
      with:
        name: playwright-report
        path: playwright-report/
```

## 📚 Resources

- [Playwright Documentation](https://playwright.dev/)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Page Object Model Pattern](https://playwright.dev/docs/pom)
- [Best Practices](https://playwright.dev/docs/best-practices)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Write tests following the established patterns
4. Run tests to ensure they pass
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.
