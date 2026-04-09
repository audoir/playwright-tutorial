# Playwright Tutorial

A comprehensive tutorial for learning Playwright end-to-end testing using a custom Next.js e-commerce application called **TestShop**.

## 🎯 What You'll Learn

- Playwright fundamentals and setup
- Writing reliable end-to-end tests
- Locator strategies and best practices
- Form testing and validation
- Visual regression testing
- API testing and network mocking
- Authentication and session management
- Mobile testing
- Debugging and maintenance
- Scaling test suites

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Start the Development Server

```bash
npm run dev
```

The TestShop application will be available at [http://localhost:3000](http://localhost:3000).

### 3. Run Playwright Tests

```bash
# Run all tests
npm test

# Run tests with HTML report
npm run test:report

# Run tests in UI mode (interactive)
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed
```

## 📚 Tutorial Structure

### TestShop Application

Our custom e-commerce application includes:

- **Homepage**: Hero section, features, newsletter signup
- **Products Page**: Product catalog with filtering, sorting, and cart functionality
- **Login Page**: Authentication form with validation
- **Contact Page**: Contact form with validation
- **About Page**: Company information

All pages include proper `data-testid` attributes for reliable testing.

### Test Files

- `tests/example.spec.ts` - Homepage tests demonstrating basic concepts
- `tests/products.spec.ts` - Product page functionality and interactions
- `tests/login.spec.ts` - Form validation and authentication flows
- `tests/login.integration.spec.ts` - Integration tests for login with real API
- `tests/api.login.spec.ts` - Direct API testing for login endpoint
- `tests/contact.spec.ts` - Contact form testing
- `tests/visual.spec.ts` - Visual regression testing examples
- `tests/api.spec.ts` - API testing and network mocking
- `tests/auth.setup.ts` - Authentication setup for session management
- `tests/authenticated.spec.ts` - Tests requiring authentication

## 🛠 Available Scripts

```bash
# Development
npm run dev              # Start Next.js dev server
npm run build           # Build for production
npm run start           # Start production server

# Testing
npm test                # Run all Playwright tests
npm run test:local      # Run tests with local base URL
npm run test:report     # Run tests and show HTML report
npm run test:ui         # Run tests in interactive UI mode
npm run test:headed     # Run tests in headed mode
npm run test:chromium   # Run tests only in Chromium
npm run test:firefox    # Run tests only in Firefox
npm run test:webkit     # Run tests only in WebKit
npm run test:mobile     # Run tests on mobile viewports
```

## 📖 Complete Tutorial

For the complete tutorial, see [PLAYWRIGHT_TUTORIAL.md](./PLAYWRIGHT_TUTORIAL.md) which covers:

1. **Introduction** - What is Playwright and why use it
2. **Installation and Configuration** - Setup and configuration options
3. **Test Runner** - Command line interface and options
4. **VS Code Extension** - IDE integration and features
5. **UI Mode** - Interactive testing and debugging
6. **Creating Tests** - Writing your first tests
7. **Locator Strategies** - Finding elements reliably
8. **Assertions** - Verifying expected behavior
9. **Visual Testing** - Screenshot comparisons
10. **API Testing** - Testing REST APIs
11. **Authentication** - Session management
12. **Maintenance** - Debugging and troubleshooting
13. **Scaling** - Organizing large test suites
14. **Best Practices** - Tips for reliable tests

## 🎭 Key Playwright Features Demonstrated

### Locator Strategies
```typescript
// By test ID (most reliable)
await page.getByTestId('login-button');

// By role (semantic)
await page.getByRole('button', { name: 'Submit' });

// By text content
await page.getByText('Welcome');

// By label
await page.getByLabel('Email Address');
```

### Assertions
```typescript
// Element visibility
await expect(page.getByTestId('logo')).toBeVisible();

// Text content
await expect(page.getByTestId('title')).toContainText('TestShop');

// URL navigation
await expect(page).toHaveURL('/products');

// Form values
await expect(page.getByTestId('input')).toHaveValue('expected');
```

### Visual Testing
```typescript
// Full page screenshot
await expect(page).toHaveScreenshot('homepage.png');

// Element screenshot
await expect(page.getByTestId('hero')).toHaveScreenshot('hero.png');
```

### API Testing
```typescript
// Direct API testing
const response = await request.get('/api/products');
expect(response.status()).toBe(200);

// Network mocking
await page.route('**/api/products', async route => {
  await route.fulfill({ status: 200, body: JSON.stringify(mockData) });
});
```

## 🏗 Project Structure

```
playwright-tutorial/
├── app/                    # Next.js application
│   ├── page.tsx           # Homepage
│   ├── products/          # Products page
│   ├── login/             # Login page
│   ├── contact/           # Contact page
│   └── about/             # About page
├── tests/                 # Playwright tests
│   ├── example.spec.ts    # Homepage tests
│   ├── products.spec.ts   # Products functionality
│   ├── login.spec.ts      # Authentication tests
│   ├── contact.spec.ts    # Contact form tests
│   ├── visual.spec.ts     # Visual regression tests
│   ├── api.spec.ts        # API testing examples
│   ├── auth.setup.ts      # Authentication setup
│   └── authenticated.spec.ts # Authenticated user tests
├── playwright.config.ts   # Playwright configuration
├── PLAYWRIGHT_TUTORIAL.md # Complete tutorial guide
└── README.md             # This file
```

## 🎨 TestShop Features

### Homepage
- Responsive navigation with mobile menu
- Hero section with call-to-action buttons
- Feature cards highlighting key benefits
- Newsletter signup form
- Social media links in footer

### Products Page
- Product grid with images and details
- Category filtering (All, Electronics, Home, Sports, Office)
- Price and name sorting
- Add to cart functionality
- Shopping cart counter
- Stock status indicators
- Search functionality

### Login Page
- Email and password validation
- Remember me checkbox
- Loading states during submission
- Success and error messages
- **Real API authentication** with JWT tokens
- HTTP-only cookie session management
- Demo credentials provided (3 test accounts)
- Responsive design

### Contact Page
- Contact information display
- Contact form with validation
- Subject dropdown with multiple options
- Success confirmation
- FAQ section
- Business hours and location

## 🧪 Test Coverage

Our test suite covers:

- **UI Interactions**: Clicking, typing, form submissions
- **Navigation**: Page routing and URL changes
- **Form Validation**: Client-side validation and error states
- **Responsive Design**: Mobile and desktop viewports
- **Visual Regression**: Screenshot comparisons
- **API Integration**: Network requests and responses
- **Authentication**: Login flows and session management
- **Error Handling**: Network failures and edge cases

## 🔧 Configuration

### Playwright Config Highlights

- **Multiple Browsers**: Chrome, Firefox, Safari, Mobile Chrome, Mobile Safari
- **Parallel Execution**: Tests run in parallel for speed
- **Auto-retry**: Failed tests retry automatically
- **Rich Debugging**: Screenshots, videos, and traces on failure
- **Web Server**: Automatically starts Next.js dev server
- **Base URL**: Configurable for different environments

### Environment Variables

```bash
# Set custom base URL
BASE_URL=http://localhost:4200 npm test

# Run in headed mode
HEADED=true npm test
```

## 📊 Debugging and Reports

### HTML Report
After running tests, view the interactive HTML report:
```bash
npx playwright show-report
```

### Trace Viewer
For failed tests, use the trace viewer to see:
- Step-by-step execution
- Screenshots at each action
- Network requests
- Console logs
- DOM snapshots

### VS Code Extension
Install the Playwright extension for:
- Running tests from the editor
- Setting breakpoints
- Recording new tests
- Viewing test results inline

## 🎯 Step-by-Step Learning Guide

### Phase 1: Setup and Exploration (15 minutes)

#### Step 1: Initial Setup
```bash
# Clone and install dependencies
npm install

# Start the development server
npm run dev
```
Visit [http://localhost:3000](http://localhost:3000) and explore the TestShop application.

#### Step 2: Explore the Project Structure
View these files in order to understand the project:

1. **Configuration Files**:
   - `package.json` - See available scripts and dependencies
   - `playwright.config.ts` - Understand test configuration
   
2. **Application Structure**:
   - `app/page.tsx` - Homepage component
   - `app/products/page.tsx` - Products page
   - `app/login/page.tsx` - Login functionality
   - `app/contact/page.tsx` - Contact form

3. **Test Files Overview**:
   - `tests/` directory - All test files
   - Start with `tests/example.spec.ts` - Basic homepage tests

### Phase 2: Basic Testing (20 minutes)

#### Step 3: Run Your First Test
```bash
# Run a single basic test file
npx playwright test tests/example.spec.ts --headed

# View the HTML report
npx playwright show-report
```

#### Step 4: Understand Test Structure
Open and study these files in order:

1. **`tests/example.spec.ts`** - Basic homepage tests
   - Navigation testing
   - Element visibility checks
   - Mobile responsiveness

2. **`tests/products.spec.ts`** - Product page interactions
   - Filtering and sorting
   - Add to cart functionality
   - Search features

#### Step 5: Interactive Testing
```bash
# Run tests in UI mode for better understanding
npm run test:ui

# Select tests/example.spec.ts and run individual tests
# Watch how each test step executes
```

### Phase 3: Form and Validation Testing (25 minutes)

#### Step 6: Form Testing Basics
```bash
# Run login tests to see form validation
npx playwright test tests/login.spec.ts --headed
```

Study these files:
1. **`tests/login.spec.ts`** - Authentication and form validation
   - Input validation
   - Error message handling
   - Success flows

2. **`tests/contact.spec.ts`** - Contact form testing
   - Multi-field forms
   - Dropdown selections
   - Form submission

#### Step 7: Run Form Tests Step by Step
```bash
# Run specific test cases
npx playwright test tests/login.spec.ts -g "should show validation errors"
npx playwright test tests/contact.spec.ts -g "should submit contact form"
```

### Phase 4: Advanced Features (30 minutes)

#### Step 8: Visual Testing
```bash
# Run visual regression tests
npx playwright test tests/visual.spec.ts --headed

# Update screenshots if needed (first run)
npx playwright test tests/visual.spec.ts --update-snapshots
```

Study: **`tests/visual.spec.ts`** - Screenshot comparisons and visual testing

#### Step 9: API Testing
```bash
# Run API tests
npx playwright test tests/api.spec.ts
```

Study: **`tests/api.spec.ts`** - Direct API testing and network mocking

#### Step 10: Authentication Setup
Study these files to understand session management:
1. **`tests/auth.setup.ts`** - Authentication setup
2. **`tests/authenticated.spec.ts`** - Tests requiring login

```bash
# Run authenticated tests
npx playwright test tests/authenticated.spec.ts
```

### Phase 5: Advanced Concepts (20 minutes)

#### Step 11: Advanced Testing Patterns
```bash
# Run advanced tests with complex scenarios
npx playwright test tests/advanced.spec.ts --headed
```

Study: **`tests/advanced.spec.ts`** - Complex testing scenarios and patterns

#### Step 12: Helper Functions
Explore: **`tests/helpers/`** directory - Reusable test utilities and page objects

### Phase 6: Running Full Test Suite (10 minutes)

#### Step 13: Progressive Test Execution
Run tests in increasing complexity:

```bash
# 1. Basic smoke tests
npx playwright test --grep "@smoke"

# 2. Single browser (fastest)
npx playwright test --project chromium

# 3. Multiple browsers
npx playwright test --project chromium --project firefox

# 4. All tests including mobile
npm test

# 5. Full test suite with report
npm run test:report
```

#### Step 14: Different Test Modes
Experience different ways to run tests:

```bash
# Headed mode (see browser)
npm run test:headed

# UI mode (interactive)
npm run test:ui

# Mobile testing
npm run test:mobile

# Specific browser testing
npm run test:firefox
npm run test:webkit
```

### Phase 7: Debugging and Analysis (15 minutes)

#### Step 15: Debugging Tools
```bash
# Run tests and explore debugging features
npm run test:report
```

In the HTML report:
1. Click on any failed test
2. View screenshots and videos
3. Open trace viewer
4. Explore network requests and console logs

#### Step 16: VS Code Integration
1. Install "Playwright Test for VSCode" extension
2. Open Test Explorer panel
3. Run individual tests from the editor
4. Set breakpoints and debug

### Complete Learning Path Summary

**Beginner (45 minutes)**:
- Phase 1: Setup → Phase 2: Basic Testing → Phase 3: Form Testing

**Intermediate (50 minutes)**:
- Phase 4: Advanced Features → Phase 5: Advanced Concepts

**Advanced (25 minutes)**:
- Phase 6: Full Test Suite → Phase 7: Debugging

**Total Time**: ~2 hours for complete mastery

### Quick Reference Commands

```bash
# Development
npm run dev                    # Start app (required for tests)

# Basic Testing
npx playwright test tests/example.spec.ts --headed    # First test
npm run test:ui                                       # Interactive mode

# Progressive Testing
npx playwright test --grep "@smoke"                   # Smoke tests only
npx playwright test --project chromium                # Single browser
npm test                                             # All tests

# Debugging
npm run test:report                                   # View results
npx playwright show-report                           # Open report
```

## 📝 Demo Credentials

For testing the login functionality, use any of these accounts:
- **Test User**: test@example.com / password123
- **Admin User**: admin@example.com / admin123  
- **Regular User**: user@example.com / user123

See [API.md](./API.md) for complete API documentation.

## 🤝 Contributing

This is a tutorial project, but feel free to:
- Report issues with the examples
- Suggest improvements to the tutorial
- Add more test scenarios
- Enhance the TestShop application

## 📚 Additional Resources

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright Best Practices](https://playwright.dev/docs/best-practices)
- [VS Code Extension](https://marketplace.visualstudio.com/items?itemName=ms-playwright.playwright)
- [Playwright Discord](https://discord.gg/playwright)

---

Happy testing with Playwright! 🎭✨
