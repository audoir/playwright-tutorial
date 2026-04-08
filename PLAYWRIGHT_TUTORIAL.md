# Learning Playwright: Complete Tutorial

## Table of Contents
1. [Introduction](#introduction)
2. [Installation and Configuration](#installation-and-configuration)
3. [Exploring the Test Runner](#exploring-the-test-runner)
4. [VS Code Extension](#vs-code-extension)
5. [Playwright UI Mode](#playwright-ui-mode)
6. [Creating Tests](#creating-tests)
7. [Visual Testing](#visual-testing)
8. [API Testing](#api-testing)
9. [Maintaining Tests](#maintaining-tests)
10. [Scaling Tests](#scaling-tests)
11. [Next Steps](#next-steps)

## Introduction

### What is Playwright?

Playwright is an open-source tool by Microsoft that enables end-to-end UI and API automation testing. Here's why you should choose Playwright:

- **Multiple browser support**: Test across Chromium, Firefox, and WebKit
- **TypeScript and other languages**: Built with TypeScript, supports multiple programming languages
- **Closer to Selenium WebDriver**: Out-of-process automation driver for better reliability
- **Playwright Test**: Similar to Jest, runs tests in parallel, built-in reporters, VS Code extension

### Key Features

- **Fast and reliable**: Auto-wait for elements, no flaky tests
- **Cross-browser**: Test on Chrome, Firefox, Safari
- **Mobile testing**: Test mobile web apps on device emulators
- **API testing**: Test REST APIs alongside UI tests
- **Visual testing**: Screenshot comparisons and visual regression testing

## Installation and Configuration

### Installing Playwright

This project already has Playwright installed, but here's how you would set it up from scratch:

```bash
npm init playwright@latest
```

During installation, you'll be prompted to:
- Choose TypeScript (recommended)
- Set up tests directory
- Optionally set up GitHub Actions workflow
- Install browsers

### Updating the Playwright Config

The `playwright.config.ts` file contains all configuration options:

```typescript
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  timeout: 30_000,
  globalTimeout: 10 * 60 * 1000,
  reporter: [['html'], ['list']],
  
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
    trace: 'on',
    actionTimeout: 0,
    ignoreHTTPSErrors: true,
    video: 'retain-on-failure',
    screenshot: 'only-on-failure',
    headless: true,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
    {
      name: 'Mobile Chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'Mobile Safari',
      use: { ...devices['iPhone 12'] },
    },
  ],

  webServer: {
    command: 'npm run dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI,
    timeout: 120 * 1000,
  },
});
```

### Key Configuration Options

- **fullyParallel**: Run tests in parallel for faster execution
- **retries**: Retry failed tests (useful in CI environments)
- **timeout**: Global timeout for each test (30 seconds)
- **globalTimeout**: Total timeout for entire test run (10 minutes)
- **trace**: Collect trace information for debugging
- **video**: Record video on failure
- **screenshot**: Take screenshots on failure
- **baseURL**: Base URL for your application
- **webServer**: Automatically start your dev server before tests

### Package.json Scripts

We've added several useful scripts to `package.json`:

```json
{
  "scripts": {
    "test": "npx playwright test",
    "test:local": "BASE_URL=http://localhost:3000 npx playwright test",
    "test:report": "npx playwright test && npx playwright show-report",
    "test:ui": "npx playwright test --ui",
    "test:headed": "npx playwright test --headed",
    "test:chromium": "npx playwright test --project chromium",
    "test:firefox": "npx playwright test --project firefox",
    "test:webkit": "npx playwright test --project webkit",
    "test:mobile": "npx playwright test --project 'Mobile Chrome' --project 'Mobile Safari'"
  }
}
```

## Exploring the Test Runner

### Command Line Interface

Playwright provides a powerful CLI for running tests:

```bash
# Run all tests
npx playwright test

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run tests for specific browser
npx playwright test --project chromium
npx playwright test --project firefox

# Run multiple browsers
npx playwright test --project chromium --project firefox

# Run specific test file
npx playwright test tests/example.spec.ts

# Run specific test by line number
npx playwright test tests/example.spec.ts:10

# Run tests with specific tag
npx playwright test --grep @smoke

# Exclude tests with specific tag
npx playwright test --grep-invert @slow
```

### Environment Variables

You can use environment variables to customize test runs:

```bash
# Set base URL
BASE_URL=http://localhost:4200 npx playwright test

# Run in headed mode
HEADED=true npx playwright test
```

## VS Code Extension

### Installing the Extension

1. Install the "Playwright Test for VSCode" extension
2. Open the Test Explorer panel
3. Use the filter to find specific tests
4. Run tests directly from the editor

### Extension Features

- **Run tests**: Click the play button next to any test
- **Debug tests**: Set breakpoints and debug step by step
- **Continuous run**: Auto-run tests when files change
- **Show browser**: Watch tests run in real browser
- **Trace viewer**: Inspect test execution with detailed traces
- **Record new tests**: Generate tests by interacting with your app

### Recording Tests with Codegen

Generate tests automatically:

```bash
npx playwright codegen http://localhost:3000
```

This opens a browser where you can:
- Interact with your application
- See code generated in real-time
- Add assertions with [ab] button
- Copy and paste generated code into test files

## Playwright UI Mode

Launch UI mode for interactive testing:

```bash
npx playwright test --ui
```

### UI Mode Features

- **Timeline view**: See each action in your test
- **Log panel**: View console logs and network requests
- **Network tab**: Inspect API calls and responses
- **Screenshots**: See what the page looked like at each step
- **Instant feedback**: Great for developing and debugging tests

## Creating Tests

### Test Structure

Playwright tests follow a familiar structure:

```typescript
import { test, expect } from '@playwright/test';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
    await page.goto('/');
  });

  test('should do something', async ({ page }) => {
    // Test implementation
    await expect(page.getByTestId('element')).toBeVisible();
  });
});
```

### Locator Strategies

Playwright provides several ways to locate elements:

```typescript
// By role (recommended)
await page.getByRole('button', { name: 'Submit' });

// By text
await page.getByText('Welcome');

// By label
await page.getByLabel('Username');

// By test ID (most reliable)
await page.getByTestId('login-button');

// By placeholder
await page.getByPlaceholder('Enter email');

// Legacy locator (use sparingly)
await page.locator('.css-selector');
```

### Common Actions

```typescript
// Navigation
await page.goto('/products');

// Clicking
await page.getByTestId('button').click();

// Typing
await page.getByTestId('input').fill('text');

// Selecting from dropdown
await page.getByTestId('select').selectOption('value');

// Checking/unchecking
await page.getByTestId('checkbox').check();
await page.getByTestId('checkbox').uncheck();

// Waiting
await page.waitForLoadState('networkidle');
await page.waitForSelector('[data-testid="element"]');
```

### Assertions

Playwright provides powerful assertions:

```typescript
// Locator assertions
await expect(page.getByTestId('element')).toBeVisible();
await expect(page.getByTestId('element')).toContainText('Expected text');
await expect(page.getByTestId('list')).toHaveCount(5);
await expect(page).toHaveURL('/expected-url');
await expect(page).toHaveTitle('Expected Title');

// Value assertions
const element = page.getByTestId('input');
await expect(element).toHaveValue('expected value');

// Custom assertions
const count = await page.getByTestId('item').count();
expect(count).toBe(3);
```

### Example Test File

Here's a comprehensive example from our test suite:

```typescript
import { test, expect } from '@playwright/test';

test.describe('TestShop Homepage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('has correct title and logo @smoke', async ({ page }) => {
    await expect(page).toHaveTitle(/TestShop/);
    await expect(page.getByTestId('logo')).toBeVisible();
    await expect(page.getByTestId('logo')).toContainText('TestShop');
  });

  test('navigation menu works correctly', async ({ page }) => {
    await expect(page.getByTestId('nav-products')).toBeVisible();
    await page.getByTestId('nav-products').click();
    await expect(page).toHaveURL('/products');
  });

  test('mobile menu functionality', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await expect(page.getByTestId('mobile-menu-button')).toBeVisible();
    await page.getByTestId('mobile-menu-button').click();
    await expect(page.getByTestId('mobile-menu')).toBeVisible();
  });
});
```

## Visual Testing

### Screenshot Testing

Playwright can capture and compare screenshots:

```typescript
test('visual regression test', async ({ page }) => {
  await page.goto('/');
  await page.waitForLoadState('networkidle');
  
  // Take screenshot of entire page
  await expect(page).toHaveScreenshot('homepage.png');
  
  // Take screenshot of specific element
  await expect(page.getByTestId('hero-section')).toHaveScreenshot('hero.png');
});
```

### Updating Screenshots

When you need to update reference screenshots:

```bash
npx playwright test tests/visual.spec.ts --update-snapshots
```

### Handling Dynamic Content

Use masks to hide dynamic content:

```typescript
await expect(page).toHaveScreenshot('page.png', {
  mask: [page.getByTestId('timestamp')] // Hide timestamp that changes
});
```

### Best Practices for Visual Testing

- Wait for `networkidle` to ensure all content is loaded
- Use masks for dynamic content (timestamps, user-specific data)
- Keep screenshots focused on specific components when possible
- Be aware that visual tests can be flaky across different environments

## API Testing

### Testing API Requests

Playwright can test APIs directly:

```typescript
import { test, expect } from '@playwright/test';

test('API endpoint returns correct data', async ({ request }) => {
  const response = await request.get('/api/products');
  expect(response.status()).toBe(200);
  
  const data = await response.json();
  expect(data).toHaveLength(6);
  expect(data[0]).toHaveProperty('name');
  expect(data[0]).toHaveProperty('price');
});

test('POST request creates new item', async ({ request }) => {
  const response = await request.post('/api/products', {
    data: {
      name: 'New Product',
      price: 99.99
    }
  });
  
  expect(response.status()).toBe(201);
  const newProduct = await response.json();
  expect(newProduct.name).toBe('New Product');
});
```

### Intercepting Network Requests

Mock API responses for testing:

```typescript
test('should handle API errors gracefully', async ({ page }) => {
  // Mock API failure
  await page.route('**/api/products', async route => {
    await route.fulfill({
      status: 500,
      contentType: 'application/json',
      body: JSON.stringify({ error: 'Server error' })
    });
  });

  await page.goto('/products');
  await expect(page.getByText('Error loading products')).toBeVisible();
});
```

### Testing Network Conditions

```typescript
test('should work offline', async ({ page, context }) => {
  // Simulate offline condition
  await context.setOffline(true);
  
  await page.goto('/');
  // Test offline behavior
});
```

## Authentication and Session Management

### Setting Up Authentication

Create an authentication setup file:

```typescript
// tests/auth.setup.ts
import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('email-input').fill('test@example.com');
  await page.getByTestId('password-input').fill('password123');
  await page.getByTestId('login-button').click();
  
  await expect(page.getByTestId('login-success')).toBeVisible();
  
  // Save authentication state
  await page.context().storageState({ path: authFile });
});
```

### Using Authentication State

```typescript
// tests/authenticated.spec.ts
import { test, expect } from '@playwright/test';

test.use({ storageState: 'playwright/.auth/user.json' });

test('authenticated user can access protected content', async ({ page }) => {
  await page.goto('/dashboard');
  await expect(page.getByTestId('user-profile')).toBeVisible();
});
```

## Maintaining Tests

### Debugging Failed Tests

When tests fail, Playwright provides several debugging tools:

1. **Screenshots**: Automatically captured on failure
2. **Videos**: Recorded when tests fail
3. **Traces**: Detailed execution traces
4. **HTML Report**: Interactive report with all debugging info

### Viewing Test Reports

```bash
# Run tests and show report
npm run test:report

# Or manually open report
npx playwright show-report
```

### Using Trace Viewer

The trace viewer is incredibly powerful for debugging:

1. Run tests with trace enabled (already configured)
2. Open the HTML report
3. Click on a failed test
4. Click "View Trace"

In the trace viewer you can:
- See screenshots at each step
- Inspect DOM at any point
- View network requests
- See console logs
- Hover over elements to see selectors

### Common Debugging Techniques

```typescript
// Add console logs
console.log('Current URL:', page.url());

// Take manual screenshots
await page.screenshot({ path: 'debug.png' });

// Pause execution for manual inspection
await page.pause();

// Wait for specific conditions
await page.waitForSelector('[data-testid="element"]');
await page.waitForLoadState('networkidle');
```

### Handling Flaky Tests

1. **Use proper waits**: Don't use `setTimeout`, use Playwright's built-in waits
2. **Wait for network idle**: `await page.waitForLoadState('networkidle')`
3. **Use auto-retry**: Configure retries in `playwright.config.ts`
4. **Improve selectors**: Use stable selectors like `data-testid`

## Scaling Tests

### Organizing Test Files

```
tests/
├── auth.setup.ts          # Authentication setup
├── example.spec.ts        # Homepage tests
├── products.spec.ts       # Products page tests
├── login.spec.ts          # Login functionality
├── contact.spec.ts        # Contact form tests
├── visual.spec.ts         # Visual regression tests
├── api.spec.ts           # API tests
└── authenticated.spec.ts  # Tests requiring authentication
```

### Helper Functions

Create reusable helper functions:

```typescript
// helpers/test-helpers.ts
import { Page, expect } from '@playwright/test';

export class TestHelper {
  constructor(private page: Page) {}

  async login(email: string, password: string) {
    await this.page.goto('/login');
    await this.page.getByTestId('email-input').fill(email);
    await this.page.getByTestId('password-input').fill(password);
    await this.page.getByTestId('login-button').click();
    await expect(this.page.getByTestId('login-success')).toBeVisible();
  }

  async addProductToCart(productId: number) {
    await this.page.getByTestId(`add-to-cart-${productId}`).click();
  }
}
```

### Environment Configuration

Use `.env` files for different environments:

```typescript
// playwright.config.ts
import dotenv from 'dotenv';
dotenv.config();

export default defineConfig({
  use: {
    baseURL: process.env.BASE_URL || 'http://localhost:3000',
  },
});
```

### Page Object Model

Organize tests using the Page Object Model:

```typescript
// pages/LoginPage.ts
import { Page, expect } from '@playwright/test';

export class LoginPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('/login');
  }

  async login(email: string, password: string) {
    await this.page.getByTestId('email-input').fill(email);
    await this.page.getByTestId('password-input').fill(password);
    await this.page.getByTestId('login-button').click();
  }

  async expectLoginSuccess() {
    await expect(this.page.getByTestId('login-success')).toBeVisible();
  }
}
```

## Best Practices

### Test Design Principles

1. **Independent tests**: Each test should be able to run independently
2. **Descriptive names**: Test names should clearly describe what they test
3. **Single responsibility**: Each test should test one specific behavior
4. **Stable selectors**: Use `data-testid` attributes for reliable element selection
5. **Proper waits**: Use Playwright's built-in waiting mechanisms

### Selector Best Practices

```typescript
// Good: Stable and semantic
await page.getByTestId('login-button');
await page.getByRole('button', { name: 'Login' });
await page.getByLabel('Email');

// Avoid: Fragile selectors
await page.locator('.btn-primary'); // CSS classes can change
await page.locator('button:nth-child(2)'); // Position-based selectors
```

### Test Data Management

```typescript
// Use constants for test data
const TEST_USER = {
  email: 'test@example.com',
  password: 'password123',
  name: 'Test User'
};

test('login with valid credentials', async ({ page }) => {
  await page.goto('/login');
  await page.getByTestId('email-input').fill(TEST_USER.email);
  await page.getByTestId('password-input').fill(TEST_USER.password);
  // ...
});
```

## Running the Tests

### Start the Development Server

First, make sure your Next.js application is running:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`.

### Run All Tests

```bash
# Run all tests
npm test

# Run with HTML report
npm run test:report

# Run in UI mode
npm run test:ui

# Run in headed mode (see browser)
npm run test:headed
```

### Run Specific Tests

```bash
# Run specific test file
npx playwright test tests/login.spec.ts

# Run tests with specific tag
npx playwright test --grep @smoke

# Run specific browser
npm run test:chromium
```

### Mobile Testing

```bash
# Run mobile tests
npm run test:mobile
```

## Next Steps

### Advanced Topics to Explore

1. **Parallel Execution**: Configure workers and sharding for faster test runs
2. **Custom Fixtures**: Create reusable test fixtures for complex setups
3. **Component Testing**: Test individual React components in isolation
4. **Performance Testing**: Measure and assert on performance metrics
5. **Accessibility Testing**: Integrate accessibility testing with axe-core
6. **Cross-browser Testing**: Set up testing across different browser versions
7. **CI/CD Integration**: Configure Playwright in GitHub Actions, Jenkins, etc.

### Useful Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices Guide](https://playwright.dev/docs/best-practices)
- [Debugging Guide](https://playwright.dev/docs/debug)
- [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)

### Community and Support

- [GitHub Repository](https://github.com/microsoft/playwright)
- [Discord Community](https://discord.gg/playwright)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/playwright)

## Conclusion

Playwright is a powerful tool for end-to-end testing that provides:

- **Reliability**: Auto-waiting and retry mechanisms
- **Speed**: Parallel execution and efficient browser automation
- **Developer Experience**: Great debugging tools and VS Code integration
- **Flexibility**: Support for multiple browsers, mobile testing, and API testing

This tutorial has covered the fundamentals and provided practical examples using our custom TestShop application. The key to success with Playwright is to:

1. Start with simple tests and gradually add complexity
2. Use stable selectors and proper waiting strategies
3. Leverage the debugging tools when tests fail
4. Organize tests well as your suite grows
5. Integrate visual and API testing for comprehensive coverage

Happy testing! 🎭
