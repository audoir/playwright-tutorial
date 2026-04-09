import { test, expect } from "@playwright/test";

test.describe("Login API", () => {
  const API_BASE_URL = process.env.BASE_URL || "http://localhost:3000";
  const LOGIN_ENDPOINT = `${API_BASE_URL}/api/auth/login`;

  test("should return 400 for missing email", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Email and password are required");
  });

  test("should return 400 for missing password", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Email and password are required");
  });

  test("should return 400 for invalid email format", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "invalid-email",
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Invalid email format");
  });

  test("should return 400 for password too short", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        password: "123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(400);
    const data = await response.json();
    expect(data.error).toBe("Password must be at least 6 characters");
  });

  test("should return 401 for invalid credentials", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "wrong@example.com",
        password: "wrongpassword",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(401);
    const data = await response.json();
    expect(data.error).toBe("Invalid email or password");
  });

  test("should return 200 for valid credentials - test user", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    
    expect(data.success).toBe(true);
    expect(data.user).toEqual({
      id: 1,
      email: "test@example.com",
      name: "Test User"
    });
    expect(data.token).toBeDefined();
    expect(typeof data.token).toBe("string");
    expect(data.rememberMe).toBe(false);

    // Check that auth cookie is set
    const cookies = response.headers()['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies).toContain('auth-token=');
  });

  test("should return 200 for valid credentials - admin user", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "admin@example.com",
        password: "admin123",
        rememberMe: true
      }
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    
    expect(data.success).toBe(true);
    expect(data.user).toEqual({
      id: 2,
      email: "admin@example.com",
      name: "Admin User"
    });
    expect(data.token).toBeDefined();
    expect(data.rememberMe).toBe(true);

    // Check that auth cookie is set with remember me
    const cookies = response.headers()['set-cookie'];
    expect(cookies).toBeDefined();
    expect(cookies).toContain('auth-token=');
    expect(cookies).toContain('Max-Age='); // Should have Max-Age for remember me
  });

  test("should return 200 for valid credentials - regular user", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "user@example.com",
        password: "user123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    
    expect(data.success).toBe(true);
    expect(data.user).toEqual({
      id: 3,
      email: "user@example.com",
      name: "Regular User"
    });
    expect(data.token).toBeDefined();
    expect(data.rememberMe).toBe(false);
  });

  test("should return 405 for GET method", async ({ request }) => {
    const response = await request.get(LOGIN_ENDPOINT);

    expect(response.status()).toBe(405);
    const data = await response.json();
    expect(data.error).toBe("Method not allowed");
  });

  test("should handle malformed JSON", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: "invalid json",
      headers: {
        'Content-Type': 'application/json'
      }
    });

    expect(response.status()).toBe(500);
    const data = await response.json();
    expect(data.error).toBe("Internal server error");
  });

  test("should have proper response time", async ({ request }) => {
    const startTime = Date.now();
    
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        password: "password123",
        rememberMe: false
      }
    });

    const endTime = Date.now();
    const responseTime = endTime - startTime;

    expect(response.status()).toBe(200);
    // Should take at least 1 second due to simulated delay
    expect(responseTime).toBeGreaterThan(900);
    // But not more than 3 seconds (allowing for some overhead)
    expect(responseTime).toBeLessThan(3000);
  });

  test("should validate token format", async ({ request }) => {
    const response = await request.post(LOGIN_ENDPOINT, {
      data: {
        email: "test@example.com",
        password: "password123",
        rememberMe: false
      }
    });

    expect(response.status()).toBe(200);
    const data = await response.json();
    
    // Token should be base64 encoded
    expect(data.token).toMatch(/^[A-Za-z0-9+/]+=*$/);
    
    // Decode and verify token contains expected format
    const decodedToken = Buffer.from(data.token, 'base64').toString();
    expect(decodedToken).toMatch(/^\d+:.*@.*:\d+$/);
  });
});
