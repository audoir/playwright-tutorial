import { test, expect } from '@playwright/test';

test.describe('Contact Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/contact');
  });

  test('displays contact information correctly', async ({ page }) => {
    await expect(page.getByTestId('page-title')).toContainText('Contact Us');
    await expect(page.getByTestId('contact-info-title')).toContainText('Get in Touch');
    
    // Check contact details
    await expect(page.getByTestId('contact-address')).toBeVisible();
    await expect(page.getByTestId('contact-phone')).toBeVisible();
    await expect(page.getByTestId('contact-email')).toBeVisible();
    await expect(page.getByTestId('contact-hours')).toBeVisible();
  });

  test('contact form is present and functional', async ({ page }) => {
    await expect(page.getByTestId('contact-form-title')).toContainText('Send us a Message');
    await expect(page.getByTestId('contact-form')).toBeVisible();
    
    // Check all form fields
    await expect(page.getByTestId('name-input')).toBeVisible();
    await expect(page.getByTestId('email-input')).toBeVisible();
    await expect(page.getByTestId('subject-select')).toBeVisible();
    await expect(page.getByTestId('message-input')).toBeVisible();
    await expect(page.getByTestId('submit-button')).toBeVisible();
  });

  test('validates required fields', async ({ page }) => {
    // Submit empty form
    await page.getByTestId('submit-button').click();
    
    // Check validation errors
    await expect(page.getByTestId('name-error')).toContainText('Name is required');
    await expect(page.getByTestId('email-error')).toContainText('Email is required');
    await expect(page.getByTestId('subject-error')).toContainText('Subject is required');
    await expect(page.getByTestId('message-error')).toContainText('Message is required');
  });

  test('validates email format', async ({ page }) => {
    await page.getByTestId('email-input').fill('invalid-email');
    await page.getByTestId('submit-button').click();
    
    await expect(page.getByTestId('email-error')).toContainText('Email is invalid');
  });

  test('validates message length', async ({ page }) => {
    await page.getByTestId('name-input').fill('John Doe');
    await page.getByTestId('email-input').fill('john@example.com');
    await page.getByTestId('subject-select').selectOption('general');
    await page.getByTestId('message-input').fill('Short');
    await page.getByTestId('submit-button').click();
    
    await expect(page.getByTestId('message-error')).toContainText('Message must be at least 10 characters');
  });

  test('subject dropdown has all options', async ({ page }) => {
    const subjectSelect = page.getByTestId('subject-select');
    
    // Check that all options are present
    await expect(subjectSelect).toContainText('Select a subject');
    await expect(subjectSelect).toContainText('General Inquiry');
    await expect(subjectSelect).toContainText('Technical Support');
    await expect(subjectSelect).toContainText('Billing Question');
    await expect(subjectSelect).toContainText('Feedback');
    await expect(subjectSelect).toContainText('Partnership');
  });

  test('successful form submission', async ({ page }) => {
    // Fill out form completely
    await page.getByTestId('name-input').fill('John Doe');
    await page.getByTestId('email-input').fill('john@example.com');
    await page.getByTestId('subject-select').selectOption('general');
    await page.getByTestId('message-input').fill('This is a test message with enough characters to pass validation.');
    
    // Submit form
    await page.getByTestId('submit-button').click();
    
    // Check loading state
    await expect(page.getByTestId('submit-button')).toContainText('Sending...');
    
    // Wait for success message
    await expect(page.getByTestId('success-message')).toBeVisible();
    await expect(page.getByTestId('success-message')).toContainText('Thank you for your message!');
  });

  test('form clears after successful submission', async ({ page }) => {
    // Fill and submit form
    await page.getByTestId('name-input').fill('John Doe');
    await page.getByTestId('email-input').fill('john@example.com');
    await page.getByTestId('subject-select').selectOption('general');
    await page.getByTestId('message-input').fill('This is a test message with enough characters.');
    await page.getByTestId('submit-button').click();
    
    // Wait for success and check form is cleared
    await expect(page.getByTestId('success-message')).toBeVisible();
    await expect(page.getByTestId('name-input')).toHaveValue('');
    await expect(page.getByTestId('email-input')).toHaveValue('');
    await expect(page.getByTestId('subject-select')).toHaveValue('');
    await expect(page.getByTestId('message-input')).toHaveValue('');
  });

  test('FAQ section is displayed', async ({ page }) => {
    await expect(page.getByTestId('faq-title')).toContainText('Frequently Asked Questions');
    
    // Check all FAQ items
    await expect(page.getByTestId('faq-1')).toBeVisible();
    await expect(page.getByTestId('faq-2')).toBeVisible();
    await expect(page.getByTestId('faq-3')).toBeVisible();
    await expect(page.getByTestId('faq-4')).toBeVisible();
    
    // Check FAQ content
    await expect(page.getByTestId('faq-1')).toContainText('How long does shipping take?');
    await expect(page.getByTestId('faq-2')).toContainText('What is your return policy?');
  });

  test('validation errors clear when user starts typing', async ({ page }) => {
    // Submit empty form to get errors
    await page.getByTestId('submit-button').click();
    await expect(page.getByTestId('name-error')).toBeVisible();
    
    // Start typing in name field
    await page.getByTestId('name-input').fill('J');
    
    // Error should disappear
    await expect(page.getByTestId('name-error')).not.toBeVisible();
  });

  test('contact information contains expected details', async ({ page }) => {
    // Check address
    await expect(page.getByTestId('contact-address')).toContainText('123 Commerce Street');
    await expect(page.getByTestId('contact-address')).toContainText('New York, NY 10001');
    
    // Check phone
    await expect(page.getByTestId('contact-phone')).toContainText('+1 (555) 123-4567');
    
    // Check email
    await expect(page.getByTestId('contact-email')).toContainText('support@testshop.com');
    
    // Check business hours
    await expect(page.getByTestId('contact-hours')).toContainText('Monday - Friday: 9:00 AM - 6:00 PM');
  });
});
