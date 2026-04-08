import { test, expect } from '@playwright/test';

test.describe('TestShop Homepage', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to homepage before each test
    await page.goto('/');
  });

  test('has correct title and logo @smoke', async ({ page }) => {
    // Expect page to have correct title
    await expect(page).toHaveTitle(/TestShop/);
    
    // Check logo is visible
    await expect(page.getByTestId('logo')).toBeVisible();
    await expect(page.getByTestId('logo')).toContainText('TestShop');
  });

  test('navigation menu works correctly', async ({ page }) => {
    const viewport = page.viewportSize();
    const isMobile = viewport && viewport.width < 768;

    if (isMobile) {
      // On mobile, desktop nav is hidden, mobile menu button should be visible
      await expect(page.getByTestId('mobile-menu-button')).toBeVisible();
      
      // Click mobile menu button to show navigation
      await page.getByTestId('mobile-menu-button').click();
      await expect(page.getByTestId('mobile-menu')).toBeVisible();
      
      // Click on Products link in mobile menu
      await page.getByTestId('mobile-menu').getByText('Products').click();
    } else {
      // On desktop, test navigation links
      await expect(page.getByTestId('nav-home')).toBeVisible();
      await expect(page.getByTestId('nav-products')).toBeVisible();
      await expect(page.getByTestId('nav-about')).toBeVisible();
      await expect(page.getByTestId('nav-contact')).toBeVisible();
      await expect(page.getByTestId('nav-login')).toBeVisible();

      // Click on Products link
      await page.getByTestId('nav-products').click();
    }
    
    await expect(page).toHaveURL('/products');
  });

  test('hero section displays correctly', async ({ page }) => {
    // Check hero title and description
    await expect(page.getByTestId('hero-title')).toBeVisible();
    await expect(page.getByTestId('hero-title')).toContainText('Welcome to TestShop');
    
    await expect(page.getByTestId('hero-description')).toBeVisible();
    await expect(page.getByTestId('hero-description')).toContainText('Your one-stop destination');

    // Check CTA buttons
    await expect(page.getByTestId('shop-now-button')).toBeVisible();
    await expect(page.getByTestId('learn-more-button')).toBeVisible();
  });

  test('features section is displayed', async ({ page }) => {
    // Check all three feature cards
    await expect(page.getByTestId('feature-quality')).toBeVisible();
    await expect(page.getByTestId('feature-shipping')).toBeVisible();
    await expect(page.getByTestId('feature-support')).toBeVisible();

    // Check feature content
    await expect(page.getByTestId('feature-quality')).toContainText('Quality Products');
    await expect(page.getByTestId('feature-shipping')).toContainText('Fast Shipping');
    await expect(page.getByTestId('feature-support')).toContainText('24/7 Support');
  });

  test('newsletter signup form is present', async ({ page }) => {
    await expect(page.getByTestId('newsletter-title')).toBeVisible();
    await expect(page.getByTestId('newsletter-email')).toBeVisible();
    await expect(page.getByTestId('newsletter-submit')).toBeVisible();

    // Test form interaction
    await page.getByTestId('newsletter-email').fill('test@example.com');
    await expect(page.getByTestId('newsletter-email')).toHaveValue('test@example.com');
  });

  test('footer contains social links', async ({ page }) => {
    await expect(page.getByTestId('social-facebook')).toBeVisible();
    await expect(page.getByTestId('social-twitter')).toBeVisible();
    await expect(page.getByTestId('social-instagram')).toBeVisible();
  });

  test('mobile menu functionality', async ({ page }) => {
    // Set mobile viewport
    await page.setViewportSize({ width: 375, height: 667 });
    
    // Mobile menu button should be visible
    await expect(page.getByTestId('mobile-menu-button')).toBeVisible();
    
    // Click mobile menu button
    await page.getByTestId('mobile-menu-button').click();
    
    // Mobile menu should appear
    await expect(page.getByTestId('mobile-menu')).toBeVisible();
  });
});
