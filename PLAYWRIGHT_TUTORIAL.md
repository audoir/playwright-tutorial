# Learning Playwright: Complete Tutorial

## 📋 How to Use This Tutorial

**This tutorial is designed to be followed step-by-step**. Each section builds on the previous one, and includes practical exercises with the included test files.

### 🎯 Learning Approach
1. **Read each section** - Understand the concepts
2. **View the code examples** - See how it's implemented
3. **Run the tests** - Execute the examples hands-on
4. **Experiment** - Try variations and modifications

### 📁 Files You'll Explore
As you progress through this tutorial, you'll examine these files in order:
- `playwright.config.ts` - Configuration
- `tests/example.spec.ts` - Basic concepts
- `tests/products.spec.ts` - Interactions
- `tests/login.spec.ts` - Forms and validation
- `tests/visual.spec.ts` - Visual testing
- `tests/api.spec.ts` - API testing
- `tests/auth.setup.ts` - Authentication
- `tests/advanced.spec.ts` - Advanced patterns

### ⏱️ Time Commitment
- **Quick Start**: 30 minutes (Sections 1-4)
- **Core Skills**: 1 hour (Sections 1-6)
- **Complete Tutorial**: 2-3 hours (All sections)

---

## Table of Contents
1. [Introduction](#introduction)
2. [Installation and Configuration](#installation-and-configuration)
3. [Exploring the Test Runner](#exploring-the-test-runner)
4. [VS Code Extension](#vs-code-extension)
5. [Playwright UI Mode](#playwright-ui-mode)
6. [Creating Tests](#creating-tests)
7. [Visual Testing](#visual-testing)
8. [API Testing](#api-testing)
9. [Authentication and Session Management](#authentication-and-session-management)
10. [Maintaining Tests](#maintaining-tests)
11. [Scaling Tests](#scaling-tests)
12. [Next Steps](#next-steps)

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

### 🎯 Learning Objectives
By the end of this section, you'll understand:
- How Playwright is configured
- Key configuration options and their purposes
- How to customize settings for different environments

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

### 👀 **HANDS-ON: Explore the Configuration**

**Step 1**: Open `playwright.config.ts` in your editor and examine the configuration.

**Step 2**: Run this command to see the current configuration in action:
```bash
npx playwright test --list
```
This shows all available tests and which browsers they'll run on.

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

### 🎯 Learning Objectives
By the end of this section, you'll be able to:
- Run tests in different modes and configurations
- Filter tests by browser, file, or tags
- Understand test execution output and reports

### 🚀 **HANDS-ON: Your First Test Run**

**Step 1**: Start your development server (required for tests):
```bash
npm run dev
```
Keep this running in a separate terminal.

**Step 2**: Run your first test in headed mode (you'll see the browser):
```bash
npx playwright test tests/example.spec.ts --headed
```
Watch how Playwright automates the browser!

**Step 3**: Run the same test headlessly (faster):
```bash
npx playwright test tests/example.spec.ts
```

**Step 4**: View the HTML report:
```bash
npx playwright show-report
```

### Command Line Interface

Playwright provides a powerful CLI for running tests:

```bash
# Run all tests
npx playwright test

# Run tests in headed mode (see browser)
npx playwright test --headed

# Run tests for specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox

# Run multiple browsers
npx playwright test --project=chromium --project=firefox

# Run specific test file
npx playwright test tests/example.spec.ts

# Run specific test by line number
npx playwright test tests/example.spec.ts:10

# Run tests with specific tag
npx playwright test --grep @smoke

# Exclude tests with specific tag
npx playwright test --grep-invert @slow
```

### 🔬 **HANDS-ON: Test Filtering and Execution**

Try these commands and observe the differences:

**Step 1**: Run tests with different browsers:
```bash
# Single browser
npx playwright test --project=chromium tests/example.spec.ts

# Multiple browsers
npx playwright test --project=chromium --project=firefox tests/example.spec.ts
```

**Step 2**: Filter tests by tags:
```bash
# Run only smoke tests
npx playwright test --grep "@smoke"

# Run all tests except slow ones
npx playwright test --grep-invert "@slow"
```

**Step 3**: Run specific test cases:
```bash
# Run tests matching a pattern
npx playwright test -g "has correct title and logo @smoke"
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

### 🎯 Learning Objectives
By the end of this section, you'll know how to:
- Use UI mode for interactive test development
- Navigate the UI mode interface
- Debug tests visually with timeline and screenshots

### 🎮 **HANDS-ON: Interactive Testing with UI Mode**

**Step 1**: Launch UI mode:
```bash
npx playwright test --ui
```
or use the npm script:
```bash
npm run test:ui
```

**Step 2**: In the UI mode interface:
1. Select `tests/example.spec.ts` from the file list
2. Click on "has correct title and logo" test
3. Click the "Run" button (▶️)
4. Watch the test execute in real-time

**Step 3**: Explore the interface:
- **Left panel**: Test files and individual tests
- **Center panel**: Browser preview showing test execution
- **Right panel**: Timeline of actions and assertions
- **Bottom panel**: Logs, network requests, and console output

**Step 4**: Try debugging:
1. Click on any step in the timeline
2. See the screenshot at that moment
3. Inspect the DOM state
4. View network requests made during that step

### UI Mode Features

- **Timeline view**: See each action in your test
- **Log panel**: View console logs and network requests
- **Network tab**: Inspect API calls and responses
- **Screenshots**: See what the page looked like at each step
- **Instant feedback**: Great for developing and debugging tests

### 🔍 **HANDS-ON: Advanced UI Mode Features**

**Step 1**: Test a more complex scenario:
1. In UI mode, select tests/products.spec.ts
2. Run "category filtering works"
3. Watch how the filtering works step by step

**Step 2**: Inspect network requests:
1. Run any test that loads the homepage
2. Click on the "Network" tab in the bottom panel
3. See all HTTP requests made during the test
4. Click on individual requests to see details

**Step 3**: Use the Pick Locator tool:
1. While a test is paused or completed
2. Click the "Pick Locator" button (🎯)
3. Hover over elements in the browser preview
4. See the suggested locators in real-time

## Creating Tests

### 🎯 Learning Objectives
By the end of this section, you'll understand:
- Playwright test structure and syntax
- Different locator strategies and when to use them
- Common actions and assertions
- How to write reliable, maintainable tests

### 📖 **HANDS-ON: Examine Existing Tests**

**Step 1**: Open `tests/example.spec.ts` and study the structure:
```bash
# Look at the file structure - notice the imports, describe blocks, and individual tests
```

**Step 2**: Run a single test to see it in action:
```bash
npx playwright test tests/example.spec.ts -g "has correct title and logo @smoke" --headed
```

**Step 3**: Open `tests/products.spec.ts` to see more complex interactions:
- Form interactions
- Element filtering
- State changes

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

### 🔍 **HANDS-ON: Practice Locator Strategies**

**Step 1**: Open the TestShop application in your browser:
```bash
# Make sure your dev server is running
npm run dev
# Visit http://localhost:3000
```

**Step 2**: Practice different locators by examining `tests/login.spec.ts`:
```bash
npx playwright test tests/login.spec.ts -g "validates required fields" --headed
```
Notice how the test uses:
- `getByTestId()` for form inputs
- `getByRole()` for buttons
- `getByText()` for error messages

**Step 3**: Experiment with the Pick Locator tool:
```bash
# Run UI mode
npm run test:ui
# Select any test, run it, then use Pick Locator to explore elements
```

**Step 4**: Compare locator reliability by examining these files:
- `tests/example.spec.ts` - Basic element location
- `tests/products.spec.ts` - Complex interactions
- `tests/contact.spec.ts` - Form elements

### Common Actions

```typescript
// Navigation
await page.goto('/products');
await page.goBack();
await page.goForward();
await page.reload();

// Clicking (various approaches)
await page.getByTestId('button').click();
await page.getByRole('button', { name: 'Sign In' }).click();
await page.getByText('Add to Cart').click();

// Form interactions
await page.getByLabel('Email Address').fill('test@example.com');
await page.getByTestId('password-input').fill('password123');
await page.getByTestId('select').selectOption('price');
await page.getByTestId('checkbox').check();
await page.getByTestId('checkbox').uncheck();

// File uploads
await page.getByTestId('file-input').setInputFiles('path/to/file.pdf');

// Keyboard actions
await page.getByTestId('search').press('Enter');
await page.keyboard.press('Escape');
await page.keyboard.type('Hello World');

// Mouse actions
await page.getByTestId('element').hover();
await page.getByTestId('element').dblclick();
await page.mouse.click(100, 200); // coordinates

// Waiting strategies
await page.getByTestId('element').waitFor(); // Wait for element
await page.waitForLoadState('networkidle');
await page.waitForURL('/expected-url');
await page.waitForTimeout(1000); // Use sparingly

// Working with multiple elements
const items = page.getByTestId('product-item');
await expect(items).toHaveCount(6);
await items.first().click();
await items.nth(2).click();

// Handling dialogs and popups
page.on('dialog', dialog => dialog.accept());
const popup = await page.waitForEvent('popup');
await popup.getByText('Close').click();

// Screenshots and visual testing
await expect(page).toHaveScreenshot('homepage.png');
await expect(page.getByTestId('hero')).toHaveScreenshot('hero-section.png');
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

### 🎯 Learning Objectives
By the end of this section, you'll know how to:
- Capture and compare screenshots for visual regression testing
- Handle dynamic content that changes between test runs
- Update reference screenshots when UI changes are intentional
- Use visual testing as part of your overall testing strategy

### 📸 **HANDS-ON: Your First Visual Test**

**Step 1**: Examine the visual test file:
```bash
# Open tests/visual.spec.ts and study the screenshot tests
```

**Step 2**: Run visual tests for the first time:
```bash
npx playwright test tests/visual.spec.ts --headed
```
This will create reference screenshots in `tests/visual.spec.ts-snapshots/`.

**Step 3**: View the generated screenshots:
```bash
# Check the screenshots directory
ls tests/visual.spec.ts-snapshots/
```

**Step 4**: Run the tests again to see comparison:
```bash
npx playwright test tests/visual.spec.ts
```
Since nothing changed, all tests should pass.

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

### 🔄 **HANDS-ON: Updating Screenshots**

**Step 1**: Make a small visual change to the app:
```bash
# Edit app/page.tsx - change the hero title text
# Save the file
```

**Step 2**: Run visual tests to see the failure:
```bash
npx playwright test tests/visual.spec.ts
```
The test will fail because the screenshot doesn't match.

**Step 3**: View the diff in the HTML report:
```bash
npx playwright show-report
```
Click on the failed test to see the visual diff.

**Step 4**: Update the reference screenshots:
```bash
npx playwright test tests/visual.spec.ts --update-snapshots
```

**Step 5**: Revert your changes and update screenshots again:
```bash
# Revert the title change in app/page.tsx
npx playwright test tests/visual.spec.ts --update-snapshots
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

### 🎭 **HANDS-ON: Masking Dynamic Content**

**Step 1**: Create a test with dynamic content:
```bash
# Look at tests/visual.spec.ts for examples of masking
# Run the test to see how masks work
npx playwright test tests/visual.spec.ts -g "with dynamic content" --headed
```

**Step 2**: Experiment with different mask strategies:
- Mask entire elements
- Mask specific regions
- Use multiple masks

### Best Practices for Visual Testing

- Wait for `networkidle` to ensure all content is loaded
- Use masks for dynamic content (timestamps, user-specific data)
- Keep screenshots focused on specific components when possible
- Be aware that visual tests can be flaky across different environments

## API Testing

### 🎯 Learning Objectives
By the end of this section, you'll understand:
- How to test APIs directly with Playwright
- Network request interception and mocking
- Testing error scenarios and edge cases
- Combining API and UI testing strategies

### 🌐 **HANDS-ON: Direct API Testing**

**Step 1**: Examine the real API test file:
```bash
# Open tests/api.login.spec.ts and study the login API test patterns
```

**Step 2**: Run API tests to see direct API testing:
```bash
npx playwright test tests/api.login.spec.ts --headed
```
Notice how these tests don't open a browser - they test the login API directly.

**Step 3**: Check what login API scenarios are tested:
```bash
# Look at the test output to see which login scenarios are covered
# The tests verify validation, authentication, error handling, and edge cases
```

### Testing API Requests

Playwright can test APIs directly using the `request` fixture. Here are real examples from our login API:

```typescript
import { test, expect } from "@playwright/test";

test.describe("Login API", () => {
  const API_BASE_URL = process.env.BASE_URL || "http://localhost:3000";
  const LOGIN_ENDPOINT = `${API_BASE_URL}/api/auth/login`;

  test("should return 400 for missing email", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Email and password are required");
  });

  test("should return 200 for valid credentials", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    
    expect(data.success).toBe(true);
    expect(data.user).toEqual({
      id: 1,
      email: "test@example.com",
      name: "Test User"
    });
    expect(data.token).toBeDefined();

    // Check that auth cookie is set
    const cookies = response.headers()['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies).toContain('auth-token=');
  });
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

### 🎭 **HANDS-ON: Network Mocking and Error Testing**

**Step 1**: Run the login API tests to see direct API testing:
```bash
npx playwright test tests/api.login.spec.ts -g "invalid credentials" --headed
```
Watch how the API handles authentication errors.

**Step 2**: Test different validation scenarios:
```bash
# Run validation tests to see how the API handles bad input
npx playwright test tests/api.login.spec.ts -g "missing" --headed
```

**Step 3**: Test response time and performance:
```bash
# Run performance tests to verify API response times
npx playwright test tests/api.login.spec.ts -g "response time" --headed
```

**Step 4**: Combine UI and API testing with integration tests:
```bash
# Run integration tests that verify both UI behavior and API calls
npx playwright test tests/login.integration.spec.ts --headed
```
These tests verify the UI updates AND that the correct API calls are made to the real login endpoint.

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

### 🎯 Learning Objectives
By the end of this section, you'll understand:
- How to set up authentication for test suites
- Managing user sessions across multiple tests
- Testing both authenticated and unauthenticated scenarios
- Best practices for handling login state

### 🔐 **HANDS-ON: Authentication Setup and Testing**

**Step 1**: Examine the authentication setup:
```bash
# Open tests/auth.setup.ts to see how authentication is configured
```

**Step 2**: Run the authentication setup:
```bash
npx playwright test tests/auth.setup.ts --headed
```
This will create a saved authentication state.

**Step 3**: Check the saved authentication:
```bash
# Look for the generated auth file
ls playwright/.auth/
```

**Step 4**: Run authenticated tests:
```bash
npx playwright test tests/authenticated.spec.ts --headed
```
Notice how these tests start already logged in.

**Step 5**: Compare with login tests:
```bash
npx playwright test tests/login.spec.ts --headed
```
These tests handle the login process within each test.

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

### 🧪 **HANDS-ON: Testing Different Authentication Scenarios**

**Step 1**: Test login validation:
```bash
npx playwright test tests/login.spec.ts -g "should show validation errors" --headed
```
See how the app handles invalid credentials.

**Step 2**: Test successful login:
```bash
npx playwright test tests/login.spec.ts -g "should login successfully" --headed
```
Watch the complete login flow.

**Step 3**: Test authenticated features:
```bash
npx playwright test tests/authenticated.spec.ts --headed
```
See how tests can start with a user already logged in.

**Step 4**: Clean up authentication state:
```bash
# Remove the auth file to test from scratch
rm -rf playwright/.auth/
npx playwright test tests/auth.setup.ts
```

## Maintaining Tests

### 🎯 Learning Objectives
By the end of this section, you'll know how to:
- Debug failed tests effectively using Playwright's tools
- Use the trace viewer for detailed test analysis
- Handle flaky tests and improve test reliability
- Maintain tests as your application evolves

### 🔍 **HANDS-ON: Debugging Tools and Techniques**

**Step 1**: Create a failing test to practice debugging:
```bash
# Run a test that might fail or create instability
npx playwright test tests/products.spec.ts -g "should filter products" --headed
```

**Step 2**: Examine the HTML report:
```bash
npm run test:report
```
In the report:
- Click on any test to see details
- View screenshots taken during execution
- Check console logs and network requests

**Step 3**: Use the trace viewer:
```bash
# Run a test and then view its trace
npx playwright test tests/example.spec.ts
npx playwright show-report
```
In the report:
1. Click on a test
2. Click "View Trace" 
3. Explore the timeline, DOM snapshots, and network activity

### Debugging Failed Tests

When tests fail, Playwright provides several debugging tools:

1. **Screenshots**: Automatically captured on failure
2. **Videos**: Recorded when tests fail
3. **Traces**: Detailed execution traces
4. **HTML Report**: Interactive report with all debugging info

### 🎬 **HANDS-ON: Video and Screenshot Analysis**

**Step 1**: Run tests with video recording:
```bash
# Videos are already configured in playwright.config.ts
npx playwright test tests/login.spec.ts --headed
```

**Step 2**: Check generated artifacts:
```bash
# Look for screenshots and videos
ls test-results/
```

**Step 3**: View artifacts in the HTML report:
```bash
npx playwright show-report
# Click on any test to see screenshots and videos
```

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

### 🛠️ **HANDS-ON: Advanced Debugging Techniques**

**Step 1**: Use `page.pause()` for interactive debugging:
```bash
# Add page.pause() to any test and run it
# This will pause execution and let you interact with the browser
```

**Step 2**: Add custom logging:
```bash
# Look at tests/advanced.spec.ts for examples of console.log usage
npx playwright test tests/advanced.spec.ts --headed
```

**Step 3**: Use the Playwright Inspector:
```bash
# Run tests with the inspector
npx playwright test tests/example.spec.ts --debug
```
This opens a debugging interface where you can:
- Step through tests line by line
- Inspect elements
- Try different locators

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

## 🎓 Final Hands-On Challenge

### Complete Testing Workflow Exercise

Now that you've learned all the concepts, let's put them together in a comprehensive exercise:

**🎯 Challenge**: Create a complete test suite for a new feature

**Step 1**: Explore the advanced test patterns:
```bash
# Study the advanced test file
npx playwright test tests/advanced.spec.ts --headed
```

**Step 2**: Run the complete test suite:
```bash
# Run all tests to see the full testing workflow
npm test
```

**Step 3**: Practice the full debugging workflow:
```bash
# Run tests and explore all debugging tools
npm run test:report
```
In the HTML report:
1. Examine passed and failed tests
2. View screenshots and videos
3. Open trace viewer for detailed analysis
4. Check network requests and console logs

**Step 4**: Test different scenarios:
```bash
# Test mobile responsiveness
npm run test:mobile

# Test different browsers
npm run test:firefox
npm run test:webkit

# Test with UI mode for interactive debugging
npm run test:ui
```

**Step 5**: Practice maintenance tasks:
```bash
# Update visual snapshots
npx playwright test tests/visual.spec.ts --update-snapshots

# Run specific test categories
npx playwright test --grep "@smoke"
npx playwright test --grep-invert "@slow"
```

### 📊 Assessment Checklist

After completing this tutorial, you should be able to:

- ✅ Configure Playwright for different environments
- ✅ Write basic UI tests with reliable locators
- ✅ Test forms, navigation, and user interactions
- ✅ Implement visual regression testing
- ✅ Test APIs directly and mock network requests
- ✅ Handle authentication and session management
- ✅ Debug failed tests using multiple tools
- ✅ Organize and scale test suites
- ✅ Run tests in different modes and browsers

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
