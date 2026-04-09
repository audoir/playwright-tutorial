import { test, expect } from "@playwright/test";

test.describe("Login Integration Tests", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("should successfully login with test user credentials", async ({ page }) => {
    // Fill in test user credentials
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for success page
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 10000,
    });

    // Verify success message
    await expect(page.getByText("Login Successful!")).toBeVisible();
    await expect(page.getByText("Welcome back to TestShop!")).toBeVisible();

    // Verify return home button works
    await expect(page.getByTestId("return-home")).toBeVisible();
  });

  test("should successfully login with admin user credentials", async ({ page }) => {
    // Fill in admin credentials
    await page.getByLabel("Email Address").fill("admin@example.com");
    await page.getByLabel("Password").fill("admin123");

    // Check remember me
    await page.getByRole("checkbox", { name: "Remember me" }).check();

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for success page
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 10000,
    });

    // Verify success message
    await expect(page.getByText("Login Successful!")).toBeVisible();
  });

  test("should successfully login with regular user credentials", async ({ page }) => {
    // Fill in regular user credentials
    await page.getByLabel("Email Address").fill("user@example.com");
    await page.getByLabel("Password").fill("user123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for success page
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 10000,
    });

    // Verify success message
    await expect(page.getByText("Login Successful!")).toBeVisible();
  });

  test("should show error for invalid credentials", async ({ page }) => {
    // Fill in invalid credentials
    await page.getByLabel("Email Address").fill("invalid@example.com");
    await page.getByLabel("Password").fill("wrongpassword");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for error message
    await expect(page.getByText("Invalid email or password")).toBeVisible({
      timeout: 10000,
    });

    // Verify we're still on login page
    await expect(page.getByTestId("login-title")).toBeVisible();
  });

  test("should show network error when API is unavailable", async ({ page }) => {
    // Mock network failure
    await page.route("/api/auth/login", route => route.abort());

    // Fill in valid credentials
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for network error message
    await expect(page.getByText("Network error. Please try again.")).toBeVisible({
      timeout: 10000,
    });
  });

  test("should handle API server error", async ({ page }) => {
    // Mock server error
    await page.route("/api/auth/login", route => 
      route.fulfill({
        status: 500,
        contentType: 'application/json',
        body: JSON.stringify({ error: 'Internal server error' })
      })
    );

    // Fill in valid credentials
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for server error message
    await expect(page.getByText("Internal server error")).toBeVisible({
      timeout: 10000,
    });
  });

  test("should show loading state during login", async ({ page }) => {
    // Fill in valid credentials
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check loading state appears
    await expect(page.getByRole("button", { name: "Signing In..." })).toBeVisible();
    await expect(page.getByRole("button", { name: "Signing In..." })).toBeDisabled();

    // Wait for success
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 10000,
    });
  });

  test("should preserve form data during validation errors", async ({ page }) => {
    // Fill in data with validation error
    await page.getByLabel("Email Address").fill("invalid-email");
    await page.getByLabel("Password").fill("123");
    await page.getByRole("checkbox", { name: "Remember me" }).check();

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check validation errors appear
    await expect(page.getByText("Email is invalid")).toBeVisible();
    await expect(page.getByText("Password must be at least 6 characters")).toBeVisible();

    // Verify form data is preserved
    await expect(page.getByLabel("Email Address")).toHaveValue("invalid-email");
    await expect(page.getByLabel("Password")).toHaveValue("123");
    await expect(page.getByRole("checkbox", { name: "Remember me" })).toBeChecked();
  });

  test("should clear errors when user starts typing", async ({ page }) => {
    // Submit empty form to get errors
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();

    // Start typing in email field
    await page.getByLabel("Email Address").fill("t");
    await expect(page.getByText("Email is required")).not.toBeVisible();

    // Password error should still be visible
    await expect(page.getByText("Password is required")).toBeVisible();

    // Start typing in password field
    await page.getByLabel("Password").fill("p");
    await expect(page.getByText("Password is required")).not.toBeVisible();
  });

  test("should navigate to home page after successful login", async ({ page }) => {
    // Login successfully
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for success page and click return home
    await expect(page.getByTestId("login-success")).toBeVisible();
    await page.getByRole("link", { name: "Return to Home" }).click();

    // Should navigate to home page
    await expect(page).toHaveURL("/");
    await expect(page.getByText("Welcome to TestShop")).toBeVisible();
  });
});
