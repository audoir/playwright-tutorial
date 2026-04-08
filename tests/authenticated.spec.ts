import { test, expect } from '@playwright/test';

// Use the authentication state from auth.setup.ts
test.use({ storageState: 'playwright/.auth/user.json' });

test.describe('Authenticated User Tests', () => {
  test('should access protected content when authenticated', async ({ page }) => {
    // This test would run with the authentication state loaded
    await page.goto('/');
    
    // In a real app, you might see different content when logged in
    // For this demo, we'll just verify the page loads
    await expect(page.getByTestId('logo')).toBeVisible();
  });

  test('should maintain session across page navigation', async ({ page }) => {
    // Navigate to different pages while authenticated
    await page.goto('/');
    await expect(page.getByTestId('logo')).toBeVisible();
    
    await page.goto('/products');
    await expect(page.getByTestId('page-title')).toBeVisible();
    
    await page.goto('/about');
    await expect(page.getByTestId('page-title')).toBeVisible();
  });

  test('should handle logout functionality', async ({ page }) => {
    await page.goto('/');
    
    // In a real app, you would click a logout button
    // For this demo, we'll simulate clearing the session
    await page.context().clearCookies();
    
    // Navigate to a page that might require authentication
    await page.goto('/');
    await expect(page.getByTestId('logo')).toBeVisible();
  });
});
