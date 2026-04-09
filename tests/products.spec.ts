import { test, expect } from "@playwright/test";

test.describe("Products Page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/products");
  });

  test("displays products correctly", async ({ page }) => {
    // Check page title
    await expect(page.getByTestId("page-title")).toContainText("Our Products");

    // Check product grid is visible
    await expect(page.getByTestId("product-grid")).toBeVisible();

    // Check that products are displayed
    await expect(page.getByTestId("product-1")).toBeVisible();
    await expect(page.getByTestId("product-2")).toBeVisible();
  });

  test("category filtering works", async ({ page }) => {
    // Click on Electronics category
    await page.getByTestId("category-electronics").click();

    // Verify Electronics category is selected (should have active styling)
    await expect(page.getByTestId("category-electronics")).toHaveClass(
      /bg-indigo-600/,
    );

    // Check that electronics products are visible
    await expect(page.getByTestId("product-1")).toBeVisible(); // Wireless Headphones
    await expect(page.getByTestId("product-2")).toBeVisible(); // Smart Watch

    // Check that non-electronics products are NOT visible
    await expect(page.getByTestId("product-3")).not.toBeVisible();
    await expect(page.getByTestId("product-4")).not.toBeVisible();
    await expect(page.getByTestId("product-5")).not.toBeVisible();
    await expect(page.getByTestId("product-6")).not.toBeVisible();
  });

  test("sorting functionality works", async ({ page }) => {
    // Change sort to price
    await page.getByTestId("sort-select").selectOption("price");

    // Verify sort option is selected
    await expect(page.getByTestId("sort-select")).toHaveValue("price");
  });

  test("add to cart functionality", async ({ page }) => {
    // Check initial cart count
    await expect(page.getByTestId("cart-count")).toContainText("0");

    // Add first product to cart
    await page.getByTestId("add-to-cart-1").click();

    // Check cart count increased
    await expect(page.getByTestId("cart-count")).toContainText("1");

    // Button should now show "Remove"
    await expect(page.getByTestId("add-to-cart-1")).toContainText("Remove");

    // Click remove
    await page.getByTestId("add-to-cart-1").click();

    // Cart count should be back to 0
    await expect(page.getByTestId("cart-count")).toContainText("0");
  });

  test("search functionality works correctly", async ({ page }) => {
    // Check search elements are present
    await expect(page.getByTestId("search-title")).toBeVisible();
    await expect(page.getByTestId("search-input")).toBeVisible();
    await expect(page.getByTestId("search-button")).toBeVisible();

    // Test search for "headphones"
    await page.getByTestId("search-input").fill("headphones");
    await expect(page.getByTestId("search-input")).toHaveValue("headphones");

    // Should show only Wireless Headphones product
    await expect(page.getByTestId("product-1")).toBeVisible(); // Wireless Headphones
    await expect(page.getByTestId("product-2")).not.toBeVisible(); // Smart Watch
    await expect(page.getByTestId("product-3")).not.toBeVisible(); // Coffee Maker
    await expect(page.getByTestId("product-4")).not.toBeVisible(); // Running Shoes
    await expect(page.getByTestId("product-5")).not.toBeVisible(); // Laptop Stand
    await expect(page.getByTestId("product-6")).not.toBeVisible(); // Water Bottle

    // Check search results info
    await expect(page.getByTestId("search-results-info")).toContainText('Found 1 product matching "headphones"');
  });

  test("search is case insensitive", async ({ page }) => {
    // Test uppercase search
    await page.getByTestId("search-input").fill("SMART");
    
    // Should show Smart Watch
    await expect(page.getByTestId("product-2")).toBeVisible(); // Smart Watch
    await expect(page.getByTestId("product-1")).not.toBeVisible(); // Wireless Headphones
    
    // Check search results info
    await expect(page.getByTestId("search-results-info")).toContainText('Found 1 product matching "SMART"');
  });

  test("search with no results", async ({ page }) => {
    // Search for something that doesn't exist
    await page.getByTestId("search-input").fill("nonexistent");
    
    // No products should be visible
    await expect(page.getByTestId("product-1")).not.toBeVisible();
    await expect(page.getByTestId("product-2")).not.toBeVisible();
    await expect(page.getByTestId("product-3")).not.toBeVisible();
    await expect(page.getByTestId("product-4")).not.toBeVisible();
    await expect(page.getByTestId("product-5")).not.toBeVisible();
    await expect(page.getByTestId("product-6")).not.toBeVisible();
    
    // Should show no products message
    await expect(page.getByTestId("no-products")).toBeVisible();
    await expect(page.getByTestId("search-results-info")).toContainText('Found 0 products matching "nonexistent"');
  });

  test("clear search functionality", async ({ page }) => {
    // First search for something
    await page.getByTestId("search-input").fill("watch");
    
    // Clear button should appear
    await expect(page.getByTestId("clear-search-button")).toBeVisible();
    
    // Click clear button
    await page.getByTestId("clear-search-button").click();
    
    // Search input should be empty
    await expect(page.getByTestId("search-input")).toHaveValue("");
    
    // Clear button should disappear
    await expect(page.getByTestId("clear-search-button")).not.toBeVisible();
    
    // All products should be visible again
    await expect(page.getByTestId("product-1")).toBeVisible();
    await expect(page.getByTestId("product-2")).toBeVisible();
    await expect(page.getByTestId("product-3")).toBeVisible();
    await expect(page.getByTestId("product-4")).toBeVisible();
    await expect(page.getByTestId("product-5")).toBeVisible();
    await expect(page.getByTestId("product-6")).toBeVisible();
    
    // Search results info should not be visible
    await expect(page.getByTestId("search-results-info")).not.toBeVisible();
  });

  test("search works with category filtering", async ({ page }) => {
    // First filter by Electronics category
    await page.getByTestId("category-electronics").click();
    
    // Then search for "smart"
    await page.getByTestId("search-input").fill("smart");
    
    // Should show only Smart Watch (Electronics + contains "smart")
    await expect(page.getByTestId("product-2")).toBeVisible(); // Smart Watch
    await expect(page.getByTestId("product-1")).not.toBeVisible(); // Wireless Headphones
    
    // Check search results info
    await expect(page.getByTestId("search-results-info")).toContainText('Found 1 product matching "smart"');
  });

  test("partial search matches work", async ({ page }) => {
    // Search for partial word "run"
    await page.getByTestId("search-input").fill("run");
    
    // Should show Running Shoes
    await expect(page.getByTestId("product-4")).toBeVisible(); // Running Shoes
    await expect(page.getByTestId("product-1")).not.toBeVisible(); // Other products
    await expect(page.getByTestId("product-2")).not.toBeVisible();
    await expect(page.getByTestId("product-3")).not.toBeVisible();
    await expect(page.getByTestId("product-5")).not.toBeVisible();
    await expect(page.getByTestId("product-6")).not.toBeVisible();
  });

  test("product information is displayed correctly", async ({ page }) => {
    // Check first product details
    await expect(page.getByTestId("product-name-1")).toContainText(
      "Wireless Headphones",
    );
    await expect(page.getByTestId("product-category-1")).toContainText(
      "Electronics",
    );
    await expect(page.getByTestId("product-price-1")).toContainText("$99.99");
    await expect(page.getByTestId("product-stock-1")).toContainText("In Stock");
  });

  test("out of stock products cannot be added to cart", async ({ page }) => {
    // Find out of stock product (Coffee Maker - product 3)
    await expect(page.getByTestId("product-stock-3")).toContainText(
      "Out of Stock",
    );

    // Add to cart button should not be present for out of stock items
    await expect(page.getByTestId("add-to-cart-3")).not.toBeVisible();
  });

  test("multiple products can be added to cart", async ({ page }) => {
    // Add multiple products
    await page.getByTestId("add-to-cart-1").click();
    await page.getByTestId("add-to-cart-2").click();
    await page.getByTestId("add-to-cart-4").click();

    // Check cart count
    await expect(page.getByTestId("cart-count")).toContainText("3");
  });

  test('category "All" shows all products', async ({ page }) => {
    // Click different category first
    await page.getByTestId("category-electronics").click();

    // Then click "All"
    await page.getByTestId("category-all").click();

    // All products should be visible
    await expect(page.getByTestId("product-1")).toBeVisible();
    await expect(page.getByTestId("product-2")).toBeVisible();
    await expect(page.getByTestId("product-3")).toBeVisible();
    await expect(page.getByTestId("product-4")).toBeVisible();
    await expect(page.getByTestId("product-5")).toBeVisible();
    await expect(page.getByTestId("product-6")).toBeVisible();
  });
});
