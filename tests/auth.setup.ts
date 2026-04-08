import { test as setup, expect } from '@playwright/test';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
  // Perform authentication steps
  await page.goto('/login');
  
  // Fill in login credentials
  await page.getByTestId('email-input').fill('test@example.com');
  await page.getByTestId('password-input').fill('password123');
  
  // Click login button
  await page.getByTestId('login-button').click();
  
  // Wait for successful login
  await expect(page.getByTestId('login-success')).toBeVisible();
  
  // Save authentication state
  await page.context().storageState({ path: authFile });
});
