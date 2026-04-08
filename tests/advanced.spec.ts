import { test, expect } from '@playwright/test';
import { TestHelper, TEST_DATA, TIMEOUTS } from './helpers/test-helpers';

test.describe('Advanced Playwright Patterns', () => {
  let helper: TestHelper;

  test.beforeEach(async ({ page }) => {
    helper = new TestHelper(page);
  });

  test('demonstrates helper functions usage', async ({ page }) => {
    // Use helper for navigation
    await helper.navigateAndWait('/');
    
    // Verify page loaded correctly
    await helper.waitForElement('logo');
    
    // Check if specific text exists on page
    const hasWelcomeText = await helper.pageContainsText('Welcome to TestShop');
    expect(hasWelcomeText).toBe(true);
    
    // Get page title using helper
    const title = await helper.getTitle();
    expect(title).toContain('TestShop');
  });

  test('demonstrates login with test data constants', async ({ page }) => {
    // Use predefined test data
    await helper.login(TEST_DATA.USERS.VALID.email, TEST_DATA.USERS.VALID.password);
    
    // Verify login success
    await helper.waitForElement('login-success');
  });

  test('demonstrates form filling with helper', async ({ page }) => {
    // Fill contact form using helper
    await helper.fillContactForm(TEST_DATA.CONTACT_FORM.VALID);
    
    // Submit form
    await page.getByTestId('submit-button').click();
    
    // Wait for success message
    await helper.waitForElement('success-message');
  });

  test('demonstrates cart functionality with helpers', async ({ page }) => {
    // Add multiple products to cart
    await helper.addProductsToCart([
      TEST_DATA.PRODUCTS.WIRELESS_HEADPHONES,
      TEST_DATA.PRODUCTS.SMART_WATCH,
      TEST_DATA.PRODUCTS.RUNNING_SHOES
    ]);
    
    // Verify cart count is correct
    const cartText = await helper.getElementText('cart-count');
    expect(cartText).toBe('3');
  });

  test('demonstrates mobile testing with helper', async ({ page }) => {
    // Set mobile viewport
    await helper.setMobileViewport();
    
    // Navigate to homepage
    await helper.navigateAndWait('/');
    
    // Check mobile menu functionality
    await page.getByTestId('mobile-menu-button').click();
    await helper.waitForElement('mobile-menu');
    
    // Switch back to desktop
    await helper.setDesktopViewport();
  });

  test('demonstrates API mocking with helper', async ({ page }) => {
    // Mock API response
    await helper.mockApiResponse('/api/products', [
      { id: 1, name: 'Mocked Product', price: 99.99 }
    ]);
    
    // Navigate to products page
    await helper.navigateAndWait('/products');
    
    // Verify page loads (with mocked data)
    await helper.waitForElement('page-title');
  });

  test('demonstrates performance measurement', async ({ page }) => {
    // Measure page load time
    const loadTime = await helper.measurePageLoad('/');
    
    // Assert reasonable load time (less than 5 seconds)
    expect(loadTime).toBeLessThan(5000);
    
    console.log(`Homepage loaded in ${loadTime}ms`);
  });

  test('demonstrates element existence checking', async ({ page }) => {
    await helper.navigateAndWait('/');
    
    // Check if elements exist without throwing errors
    const logoExists = await helper.elementExists('logo');
    const nonExistentExists = await helper.elementExists('non-existent-element');
    
    expect(logoExists).toBe(true);
    expect(nonExistentExists).toBe(false);
  });

  test('demonstrates session management', async ({ page }) => {
    // Login first
    await helper.login();
    
    // Clear session
    await helper.clearSession();
    
    // Navigate to a page (should work without authentication in this demo)
    await helper.navigateAndWait('/');
    await helper.waitForElement('logo');
  });

  test('demonstrates screenshot with timestamp', async ({ page }) => {
    await helper.navigateAndWait('/');
    
    // Take timestamped screenshot
    await helper.takeTimestampedScreenshot('homepage-test');
    
    // Navigate to products and take another
    await helper.navigateAndWait('/products');
    await helper.takeTimestampedScreenshot('products-test');
  });

  test('demonstrates network idle waiting', async ({ page }) => {
    await helper.navigateAndWait('/');
    
    // Explicitly wait for network to be idle
    await helper.waitForNetworkIdle();
    
    // Take screenshot after network is idle
    await expect(page).toHaveScreenshot('network-idle-homepage.png');
  });

  test('demonstrates error handling patterns', async ({ page }) => {
    // Test with invalid login credentials
    await helper.navigateAndWait('/login');
    
    await helper.fillAndVerify('email-input', TEST_DATA.USERS.INVALID.email);
    await helper.fillAndVerify('password-input', TEST_DATA.USERS.INVALID.password);
    
    await page.getByTestId('login-button').click();
    
    // Wait for error message
    await helper.waitForElement('error-message');
    
    // Verify error message content
    const errorText = await helper.getElementText('error-message');
    expect(errorText).toContain('Invalid email or password');
  });

  test('demonstrates form validation patterns', async ({ page }) => {
    await helper.navigateAndWait('/contact');
    
    // Submit empty form to trigger validation
    await page.getByTestId('submit-button').click();
    
    // Check that all validation errors appear
    await helper.waitForElement('name-error');
    await helper.waitForElement('email-error');
    await helper.waitForElement('subject-error');
    await helper.waitForElement('message-error');
    
    // Verify error messages
    expect(await helper.getElementText('name-error')).toContain('Name is required');
    expect(await helper.getElementText('email-error')).toContain('Email is required');
  });

  test('demonstrates navigation patterns', async ({ page }) => {
    // Start at homepage
    await helper.navigateAndWait('/');
    
    // Navigate through different pages
    await helper.clickAndNavigate('nav-products', '/products');
    await helper.clickAndNavigate('nav-about', '/about');
    await helper.clickAndNavigate('nav-contact', '/contact');
    
    // Use browser back button
    await helper.goBack();
    expect(helper.getCurrentUrl()).toContain('/about');
    
    // Use browser forward button
    await helper.goForward();
    expect(helper.getCurrentUrl()).toContain('/contact');
  });

  test('demonstrates JavaScript execution', async ({ page }) => {
    await helper.navigateAndWait('/');
    
    // Execute JavaScript to get window dimensions
    const dimensions = await page.evaluate(() => {
      return {
        width: window.innerWidth,
        height: window.innerHeight,
        userAgent: navigator.userAgent
      };
    });
    
    expect(dimensions.width).toBeGreaterThan(0);
    expect(dimensions.height).toBeGreaterThan(0);
    expect(dimensions.userAgent).toBeDefined();
  });

  test('demonstrates hover interactions', async ({ page }) => {
    await helper.navigateAndWait('/');
    
    // Hover over navigation items and take screenshots
    await helper.hoverAndScreenshot('nav-products', 'hover-products');
    await helper.hoverAndScreenshot('nav-about', 'hover-about');
    
    // Verify hover effects (if any styling changes)
    await page.getByTestId('nav-products').hover();
    // Add assertions for hover states if needed
  });

  test.skip('demonstrates file upload (when implemented)', async ({ page }) => {
    // This would be used if the application had file upload functionality
    // await helper.navigateAndWait('/upload');
    // await helper.uploadFile('file-input', 'test-files/sample.pdf');
  });

  test.skip('demonstrates download handling (when implemented)', async ({ page }) => {
    // This would be used if the application had download functionality
    // await helper.navigateAndWait('/downloads');
    // const downloadPath = await helper.waitForDownload();
    // expect(downloadPath).toBeDefined();
  });
});
