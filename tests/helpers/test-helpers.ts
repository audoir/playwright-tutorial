import { Page, expect } from '@playwright/test';

/**
 * Helper class containing reusable test utilities
 * Demonstrates the Page Object Model pattern and common test patterns
 */
export class TestHelper {
  constructor(private page: Page) {}

  /**
   * Navigate to a page and wait for it to be fully loaded
   */
  async navigateAndWait(url: string) {
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Fill a form field and verify the value was set
   */
  async fillAndVerify(testId: string, value: string) {
    await this.page.getByTestId(testId).fill(value);
    await expect(this.page.getByTestId(testId)).toHaveValue(value);
  }

  /**
   * Click an element and wait for navigation
   */
  async clickAndNavigate(testId: string, expectedUrl: string) {
    await this.page.getByTestId(testId).click();
    await expect(this.page).toHaveURL(expectedUrl);
  }

  /**
   * Wait for an element to be visible with custom timeout
   */
  async waitForElement(testId: string, timeout: number = 5000) {
    await expect(this.page.getByTestId(testId)).toBeVisible({ timeout });
  }

  /**
   * Take a screenshot with timestamp
   */
  async takeTimestampedScreenshot(name: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    await this.page.screenshot({ path: `screenshots/${name}-${timestamp}.png` });
  }

  /**
   * Login helper function
   */
  async login(email: string = 'test@example.com', password: string = 'password123') {
    await this.navigateAndWait('/login');
    await this.fillAndVerify('email-input', email);
    await this.fillAndVerify('password-input', password);
    await this.page.getByTestId('login-button').click();
    await this.waitForElement('login-success');
  }

  /**
   * Add multiple products to cart
   */
  async addProductsToCart(productIds: number[]) {
    await this.navigateAndWait('/products');
    
    for (const id of productIds) {
      await this.page.getByTestId(`add-to-cart-${id}`).click();
    }
    
    // Verify cart count
    await expect(this.page.getByTestId('cart-count')).toContainText(productIds.length.toString());
  }

  /**
   * Fill contact form with provided data
   */
  async fillContactForm(data: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) {
    await this.navigateAndWait('/contact');
    await this.fillAndVerify('name-input', data.name);
    await this.fillAndVerify('email-input', data.email);
    await this.page.getByTestId('subject-select').selectOption(data.subject);
    await this.fillAndVerify('message-input', data.message);
  }

  /**
   * Check if element exists without throwing error
   */
  async elementExists(testId: string): Promise<boolean> {
    try {
      await this.page.getByTestId(testId).waitFor({ state: 'visible', timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get text content of an element
   */
  async getElementText(testId: string): Promise<string> {
    return await this.page.getByTestId(testId).textContent() || '';
  }

  /**
   * Wait for network requests to complete
   */
  async waitForNetworkIdle() {
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Mock API response
   */
  async mockApiResponse(endpoint: string, response: any, status: number = 200) {
    await this.page.route(`**${endpoint}`, async route => {
      await route.fulfill({
        status,
        contentType: 'application/json',
        body: JSON.stringify(response)
      });
    });
  }

  /**
   * Clear all cookies and local storage
   */
  async clearSession() {
    await this.page.context().clearCookies();
    await this.page.evaluate(() => {
      localStorage.clear();
      sessionStorage.clear();
    });
  }

  /**
   * Set viewport to mobile size
   */
  async setMobileViewport() {
    await this.page.setViewportSize({ width: 375, height: 667 });
  }

  /**
   * Set viewport to desktop size
   */
  async setDesktopViewport() {
    await this.page.setViewportSize({ width: 1280, height: 720 });
  }

  /**
   * Check accessibility violations (requires axe-core)
   */
  async checkAccessibility() {
    // This would require installing @axe-core/playwright
    // await injectAxe(this.page);
    // const accessibilityScanResults = await checkA11y(this.page);
    // expect(accessibilityScanResults.violations).toEqual([]);
  }

  /**
   * Measure page load performance
   */
  async measurePageLoad(url: string) {
    const startTime = Date.now();
    await this.page.goto(url);
    await this.page.waitForLoadState('networkidle');
    const endTime = Date.now();
    const loadTime = endTime - startTime;
    
    console.log(`Page ${url} loaded in ${loadTime}ms`);
    return loadTime;
  }

  /**
   * Hover over element and take screenshot
   */
  async hoverAndScreenshot(testId: string, screenshotName: string) {
    await this.page.getByTestId(testId).hover();
    await this.page.screenshot({ path: `screenshots/${screenshotName}.png` });
  }

  /**
   * Drag and drop helper
   */
  async dragAndDrop(sourceTestId: string, targetTestId: string) {
    const source = this.page.getByTestId(sourceTestId);
    const target = this.page.getByTestId(targetTestId);
    await source.dragTo(target);
  }

  /**
   * Upload file helper
   */
  async uploadFile(inputTestId: string, filePath: string) {
    const fileInput = this.page.getByTestId(inputTestId);
    await fileInput.setInputFiles(filePath);
  }

  /**
   * Handle dialog (alert, confirm, prompt)
   */
  async handleDialog(accept: boolean = true, promptText?: string) {
    this.page.on('dialog', async dialog => {
      if (dialog.type() === 'prompt' && promptText) {
        await dialog.accept(promptText);
      } else if (accept) {
        await dialog.accept();
      } else {
        await dialog.dismiss();
      }
    });
  }

  /**
   * Wait for download and return path
   */
  async waitForDownload(): Promise<string> {
    const downloadPromise = this.page.waitForEvent('download');
    // Trigger download action here
    const download = await downloadPromise;
    const path = await download.path();
    return path || '';
  }

  /**
   * Get current URL
   */
  getCurrentUrl(): string {
    return this.page.url();
  }

  /**
   * Go back in browser history
   */
  async goBack() {
    await this.page.goBack();
  }

  /**
   * Go forward in browser history
   */
  async goForward() {
    await this.page.goForward();
  }

  /**
   * Reload the page
   */
  async reload() {
    await this.page.reload();
  }

  /**
   * Execute JavaScript in the browser
   */
  async executeScript(script: string) {
    return await this.page.evaluate(script);
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Check if page contains text
   */
  async pageContainsText(text: string): Promise<boolean> {
    try {
      await expect(this.page.getByText(text)).toBeVisible({ timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * Test data constants
 */
export const TEST_DATA = {
  USERS: {
    VALID: {
      email: 'test@example.com',
      password: 'password123',
      name: 'Test User'
    },
    INVALID: {
      email: 'invalid@example.com',
      password: 'wrongpassword',
      name: 'Invalid User'
    }
  },
  CONTACT_FORM: {
    VALID: {
      name: 'John Doe',
      email: 'john@example.com',
      subject: 'general',
      message: 'This is a test message with sufficient length for validation.'
    },
    INVALID: {
      name: '',
      email: 'invalid-email',
      subject: '',
      message: 'Short'
    }
  },
  PRODUCTS: {
    WIRELESS_HEADPHONES: 1,
    SMART_WATCH: 2,
    COFFEE_MAKER: 3,
    RUNNING_SHOES: 4,
    LAPTOP_STAND: 5,
    WATER_BOTTLE: 6
  }
};

/**
 * Common selectors
 */
export const SELECTORS = {
  NAVIGATION: {
    LOGO: '[data-testid="logo"]',
    HOME: '[data-testid="nav-home"]',
    PRODUCTS: '[data-testid="nav-products"]',
    ABOUT: '[data-testid="nav-about"]',
    CONTACT: '[data-testid="nav-contact"]',
    LOGIN: '[data-testid="nav-login"]'
  },
  FORMS: {
    LOGIN_FORM: '[data-testid="login-form"]',
    CONTACT_FORM: '[data-testid="contact-form"]',
    EMAIL_INPUT: '[data-testid="email-input"]',
    PASSWORD_INPUT: '[data-testid="password-input"]',
    SUBMIT_BUTTON: '[data-testid="submit-button"]'
  },
  PRODUCTS: {
    GRID: '[data-testid="product-grid"]',
    CART_COUNT: '[data-testid="cart-count"]',
    SEARCH_INPUT: '[data-testid="search-input"]',
    SORT_SELECT: '[data-testid="sort-select"]'
  }
};

/**
 * Wait times in milliseconds
 */
export const TIMEOUTS = {
  SHORT: 1000,
  MEDIUM: 5000,
  LONG: 10000,
  NETWORK: 30000
};
