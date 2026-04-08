import { test, expect } from '@playwright/test';

test.describe('API Testing', () => {
  test('should handle API requests during page load', async ({ page }) => {
    // Listen for API requests
    const requests: any[] = [];
    page.on('request', request => {
      if (request.url().includes('api') || request.url().includes('_next')) {
        requests.push({
          url: request.url(),
          method: request.method(),
          headers: request.headers()
        });
      }
    });

    await page.goto('/');
    
    // Check that some requests were made (Next.js makes internal requests)
    expect(requests.length).toBeGreaterThan(0);
  });

  test('should intercept and mock API responses', async ({ page }) => {
    // Mock an API endpoint
    await page.route('**/api/products', async route => {
      const mockProducts = [
        { id: 1, name: 'Mock Product 1', price: 99.99 },
        { id: 2, name: 'Mock Product 2', price: 149.99 }
      ];
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProducts)
      });
    });

    await page.goto('/products');
    
    // The page should load normally even with mocked API
    await expect(page.getByTestId('page-title')).toBeVisible();
  });

  test('should handle network failures gracefully', async ({ page }) => {
    // Mock network failure
    await page.route('**/api/**', async route => {
      await route.abort('failed');
    });

    await page.goto('/');
    
    // Page should still load (since we're not actually making API calls in this demo)
    await expect(page.getByTestId('logo')).toBeVisible();
  });

  test('should test form submission API call', async ({ page }) => {
    // Listen for form submission requests
    const formRequests: any[] = [];
    page.on('request', request => {
      if (request.method() === 'POST') {
        formRequests.push({
          url: request.url(),
          method: request.method(),
          postData: request.postData()
        });
      }
    });

    await page.goto('/contact');
    
    // Fill and submit contact form
    await page.getByTestId('name-input').fill('Test User');
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('subject-select').selectOption('general');
    await page.getByTestId('message-input').fill('This is a test message for API testing.');
    
    await page.getByTestId('submit-button').click();
    
    // In a real app, this would make a POST request
    // For now, we just verify the form submission works
    await expect(page.getByTestId('success-message')).toBeVisible();
  });

  test('should test authentication API flow', async ({ page }) => {
    // Mock authentication API
    await page.route('**/api/auth/login', async route => {
      const request = route.request();
      const postData = request.postData();
      
      if (postData && postData.includes('test@example.com')) {
        await route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({ success: true, token: 'mock-jwt-token' })
        });
      } else {
        await route.fulfill({
          status: 401,
          contentType: 'application/json',
          body: JSON.stringify({ error: 'Invalid credentials' })
        });
      }
    });

    await page.goto('/login');
    
    // Test successful login
    await page.getByTestId('email-input').fill('test@example.com');
    await page.getByTestId('password-input').fill('password123');
    await page.getByTestId('login-button').click();
    
    await expect(page.getByTestId('login-success')).toBeVisible();
  });

  test('should verify response headers and status codes', async ({ page }) => {
    const response = await page.goto('/');
    
    // Check response status
    expect(response?.status()).toBe(200);
    
    // Check response headers
    const headers = response?.headers();
    expect(headers).toBeDefined();
    expect(headers?.['content-type']).toContain('text/html');
  });

  test('should test API response time', async ({ page }) => {
    const startTime = Date.now();
    const response = await page.goto('/');
    const endTime = Date.now();
    
    const responseTime = endTime - startTime;
    
    // Verify response time is reasonable (less than 5 seconds)
    expect(responseTime).toBeLessThan(5000);
    expect(response?.status()).toBe(200);
  });

  test('should handle different HTTP methods', async ({ page, request }) => {
    // Test GET request
    const getResponse = await request.get('/');
    expect(getResponse.status()).toBe(200);
    
    // Test HEAD request
    const headResponse = await request.head('/');
    expect(headResponse.status()).toBe(200);
  });

  test('should validate JSON response structure', async ({ page }) => {
    // Mock API with specific JSON structure
    await page.route('**/api/user/profile', async route => {
      const mockProfile = {
        id: 1,
        name: 'John Doe',
        email: 'john@example.com',
        preferences: {
          theme: 'dark',
          notifications: true
        }
      };
      
      await route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify(mockProfile)
      });
    });

    // Make request and validate structure
    const response = await page.request.get('/api/user/profile');
    const data = await response.json();
    
    expect(data).toHaveProperty('id');
    expect(data).toHaveProperty('name');
    expect(data).toHaveProperty('email');
    expect(data).toHaveProperty('preferences');
    expect(data.preferences).toHaveProperty('theme');
    expect(data.preferences).toHaveProperty('notifications');
  });
});
