import { test, expect } from '@playwright/test';

test.describe('Visual Testing', () => {
  // Configure visual tests to be more stable
  test.beforeEach(async ({ page }) => {
    // Disable animations to ensure consistent screenshots
    await page.addStyleTag({
      content: `
        *, *::before, *::after {
          animation-duration: 0s !important;
          animation-delay: 0s !important;
          transition-duration: 0s !important;
          transition-delay: 0s !important;
        }
      `
    });
  });
  test('homepage visual regression test', async ({ page }) => {
    await page.goto('/');
    
    // Wait for key elements to be visible instead of networkidle
    await page.getByTestId('logo').waitFor();
    await page.getByTestId('hero-title').waitFor();
    
    // Take screenshot of the entire page
    await expect(page).toHaveScreenshot('homepage-full.png', {
      threshold: 0.2 // Allow for small differences in rendering
    });
  });

  test('products page visual test', async ({ page }) => {
    await page.goto('/products');
    
    // Wait for products to load
    await page.getByTestId('product-grid').waitFor();
    await page.getByTestId('product-1').waitFor();
    
    // Take screenshot of products page
    await expect(page).toHaveScreenshot('products-page.png', {
      threshold: 0.2
    });
  });

  test('login form visual test', async ({ page }) => {
    await page.goto('/login');
    
    // Wait for form to be visible
    await page.getByTestId('login-form').waitFor();
    
    // Take screenshot of login form
    await expect(page.getByTestId('login-form')).toHaveScreenshot('login-form.png', {
      threshold: 0.2
    });
  });

  test('mobile homepage visual test', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    
    // Wait for key mobile elements
    await page.getByTestId('logo').waitFor();
    await page.getByTestId('mobile-menu-button').waitFor();
    
    // Take mobile screenshot
    await expect(page).toHaveScreenshot('homepage-mobile.png', {
      threshold: 0.2
    });
  });

  test('hero section with mask', async ({ page }) => {
    await page.goto('/');
    
    // Wait for hero section to load
    await page.getByTestId('hero-title').waitFor();
    await page.getByTestId('newsletter-email').waitFor();
    
    // Take screenshot with mask to hide dynamic content
    await expect(page).toHaveScreenshot('hero-section.png', {
      mask: [page.getByTestId('newsletter-email')], // Mask input field that might have focus states
      threshold: 0.3 // Allow for small differences in rendering
    });
  });

  test('error state visual test', async ({ page }) => {
    await page.goto('/login');
    
    // Wait for form to load
    await page.getByTestId('login-form').waitFor();
    
    // Trigger validation errors
    await page.getByTestId('login-button').click();
    
    // Wait for errors to appear
    await page.getByTestId('email-error').waitFor();
    
    // Take screenshot of error state
    await expect(page.getByTestId('login-form')).toHaveScreenshot('login-form-errors.png', {
      threshold: 0.2
    });
  });

  test('product card visual test', async ({ page }) => {
    await page.goto('/products');
    
    // Wait for first product to load
    await page.getByTestId('product-1').waitFor();
    
    // Take screenshot of first product card
    await expect(page.getByTestId('product-1')).toHaveScreenshot('product-card.png', {
      threshold: 0.2
    });
  });

  test('navigation menu visual test', async ({ page }) => {
    await page.goto('/');
    
    // Wait for navigation to load
    await page.getByTestId('logo').waitFor();
    
    // Take screenshot of navigation
    await expect(page.locator('nav')).toHaveScreenshot('navigation.png', {
      threshold: 0.2
    });
  });
});
