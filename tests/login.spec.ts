import { test, expect } from "@playwright/test";

test.describe("Login Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
  });

  test("displays login form correctly", async ({ page }) => {
    // Check page title
    await expect(page.getByTestId("login-title")).toContainText("Sign In");

    // Check form elements are present
    await expect(page.getByTestId("login-form")).toBeVisible();
    await expect(page.getByTestId("email-input")).toBeVisible();
    await expect(page.getByTestId("password-input")).toBeVisible();
    await expect(page.getByTestId("remember-me")).toBeVisible();
    await expect(page.getByTestId("login-button")).toBeVisible();
  });

  test("shows demo credentials", async ({ page }) => {
    await expect(page.getByTestId("demo-title")).toContainText(
      "Demo Credentials",
    );
    await expect(page.getByTestId("demo-email")).toContainText(
      "test@example.com",
    );
    await expect(page.getByTestId("demo-password")).toContainText(
      "password123",
    );
  });

  test("validates required fields", async ({ page }) => {
    // Try to submit empty form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check for validation errors
    await expect(page.getByText("Email is required")).toBeVisible();
    await expect(page.getByText("Password is required")).toBeVisible();
  });

  test("validates email format", async ({ page }) => {
    // Enter invalid email but valid password
    await page.getByLabel("Email Address").fill("invalid-email@123");
    await page.getByLabel("Password").fill("validpassword");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check for email validation error with timeout
    await expect(page.getByText("Email is invalid")).toBeVisible({
      timeout: 5000,
    });
  });

  test("validates password length", async ({ page }) => {
    // Enter short password
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("123");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check for password validation error
    await expect(
      page.getByText("Password must be at least 6 characters"),
    ).toBeVisible();
  });

  test("successful login with correct credentials", async ({ page }) => {
    // Fill in correct credentials
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check loading state appears
    await expect(page.getByRole("button", { name: "Signing In..." })).toBeVisible();

    // Wait for success page (API has 1 second delay)
    await expect(page.getByTestId("login-success")).toBeVisible({
      timeout: 10000,
    });

    // Wait for return home button
    await expect(
      page.getByRole("link", { name: "Return to Home" }),
    ).toBeVisible();
  });

  test("shows error for incorrect credentials", async ({ page }) => {
    // Fill in incorrect credentials
    await page.getByLabel("Email Address").fill("wrong@example.com");
    await page.getByLabel("Password").fill("wrongpassword");

    // Submit form
    await page.getByRole("button", { name: "Sign In" }).click();

    // Check loading state appears
    await expect(page.getByRole("button", { name: "Signing In..." })).toBeVisible();

    // Wait for error message with longer timeout (API has 1 second delay)
    await expect(page.getByText("Invalid email or password")).toBeVisible({
      timeout: 10000,
    });
  });

  test("remember me checkbox works", async ({ page }) => {
    // Check remember me checkbox
    await page.getByRole("checkbox", { name: "Remember me" }).check();
    await expect(
      page.getByRole("checkbox", { name: "Remember me" }),
    ).toBeChecked();

    // Uncheck it
    await page.getByRole("checkbox", { name: "Remember me" }).uncheck();
    await expect(
      page.getByRole("checkbox", { name: "Remember me" }),
    ).not.toBeChecked();
  });

  test("forgot password link is present", async ({ page }) => {
    await expect(page.getByTestId("forgot-password")).toBeVisible();
    await expect(page.getByTestId("forgot-password")).toContainText(
      "Forgot your password?",
    );
  });

  test("signup link is present", async ({ page }) => {
    await expect(page.getByTestId("signup-link")).toBeVisible();
    await expect(page.getByTestId("signup-link")).toContainText("Sign up");
  });

  test("form clears validation errors when user types", async ({ page }) => {
    // Submit empty form to get errors
    await page.getByRole("button", { name: "Sign In" }).click();
    await expect(page.getByText("Email is required")).toBeVisible();

    // Start typing in email field
    await page.getByLabel("Email Address").fill("t");

    // Error should disappear
    await expect(page.getByText("Email is required")).not.toBeVisible();
  });

  test("return home button works after successful login", async ({ page }) => {
    // Login successfully
    await page.getByLabel("Email Address").fill("test@example.com");
    await page.getByLabel("Password").fill("password123");
    await page.getByRole("button", { name: "Sign In" }).click();

    // Wait for success page and click return home
    await expect(page.getByTestId("login-success")).toBeVisible();
    await page.getByRole("link", { name: "Return to Home" }).click();

    // Should navigate to home page
    await expect(page).toHaveURL("/");
  });
});
