import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
  });

  test('displays login form correctly', async ({ page }) => {
    // Check page title
    await expect(page.getByTestId('login-title')).toContainText('Sign In');
    
    // Check form elements are present
    await expect(page.getByTestId('login-form')).toBeVisible();
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('password-input')).toBeVisible();
    await expect(page.getByTestId('remember-me')).toBeVisible();
    await expect(page.getByTestId('login-button')).toBeVisible();
  });

  test('shows demo credentials', async ({ page }) => {
    await expect(page.getByTestId('demo-title')).toContainText('Demo Credentials');
    await expect(page.getByTestId('demo-email')).toContainText('test@example.com');
    await expect(page.getByTestId('demo-password')).toContainText('password123');
  });

  test('validates required fields', async ({ page }) => {
    // Try to submit empty form
    await page.getByTestId('login-button').click();
    
    // Check for validation errors
    await expect(page.getByTestId('email-error')).toContainText('Email is required');
    await expect(page.getByTestId('password-error')).toContainText('Password is required');
  });

  test('validates email format', async ({ page }) => {
    // Enter invalid email
    await page.getByTestId('email-input').fill('invalid-email');
    await page.getByTestId('login-button').click();
    
    // Check for email validation error with timeout
    await expect(page.getByTestId('email-error')).toContainText('Email is invalid', { timeout: 5000 });
  });

  test('validates password length', async ({ page }) => {
    // Enter short password
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('123');
    await page.getByTestId('login-button').click();
    
    // Check for password validation error
    await expect(page.getByTestId('password-error')).toContainText('Password must be at least 6 characters');
  });

  test('successful login with correct credentials', async ({ page }) => {
    // Fill in correct credentials
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('password123');
    
    // Submit form
    await page.getByTestId('login-button').click();
    
    // Wait for success page (loading state might be too fast to catch)
    await expect(page.getByTestId('login-success')).toBeVisible({ timeout: 10000 });
    
    // Wait for return home button
    await expect(page.getByTestId('return-home')).toBeVisible();
  });

  test('shows error for incorrect credentials', async ({ page }) => {
    // Fill in incorrect credentials
    await page.getByTestId('email-input').fill('wrong@example.com');
    await page.getByTestId('password-input').fill('wrongpassword');
    
    // Submit form
    await page.getByTestId('login-button').click();
    
    // Wait for error message with longer timeout
    await expect(page.getByTestId('error-message')).toContainText('Invalid email or password', { timeout: 10000 });
  });

  test('remember me checkbox works', async ({ page }) => {
    // Check remember me checkbox
    await page.getByTestId('remember-me').check();
    await expect(page.getByTestId('remember-me')).toBeChecked();
    
    // Uncheck it
    await page.getByTestId('remember-me').uncheck();
    await expect(page.getByTestId('remember-me')).not.toBeChecked();
  });

  test('forgot password link is present', async ({ page }) => {
    await expect(page.getByTestId('forgot-password')).toBeVisible();
    await expect(page.getByTestId('forgot-password')).toContainText('Forgot your password?');
  });

  test('signup link is present', async ({ page }) => {
    await expect(page.getByTestId('signup-link')).toBeVisible();
    await expect(page.getByTestId('signup-link')).toContainText('Sign up');
  });

  test('form clears validation errors when user types', async ({ page }) => {
    // Submit empty form to get errors
    await page.getByTestId('login-button').click();
    await expect(page.getByTestId('email-error')).toBeVisible();
    
    // Start typing in email field
    await page.getByTestId('email-input').fill('t');
    
    // Error should disappear
    await expect(page.getByTestId('email-error')).not.toBeVisible();
  });

  test('return home button works after successful login', async ({ page }) => {
    // Login successfully
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();
    
    // Wait for success page and click return home
    await expect(page.getByTestId('login-success')).toBeVisible();
    await page.getByTestId('return-home').click();
    
    // Should navigate to home page
    await expect(page).toHaveURL('/');
  });
});
