import { test, expect } from '@playwright/test';

test.describe('Products Page', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/products');
  });

  test('displays products correctly', async ({ page }) => {
    // Check page title
    await expect(page.getByTestId('page-title')).toContainText('Our Products');
    
    // Check product grid is visible
    await expect(page.getByTestId('product-grid')).toBeVisible();
    
    // Check that products are displayed
    await expect(page.getByTestId('product-1')).toBeVisible();
    await expect(page.getByTestId('product-2')).toBeVisible();
  });

  test('category filtering works', async ({ page }) => {
    // Click on Electronics category
    await page.getByTestId('category-electronics').click();
    
    // Verify Electronics category is selected (should have active styling)
    await expect(page.getByTestId('category-electronics')).toHaveClass(/bg-indigo-600/);
    
    // Check that electronics products are visible
    await expect(page.getByTestId('product-1')).toBeVisible(); // Wireless Headphones
    await expect(page.getByTestId('product-2')).toBeVisible(); // Smart Watch
  });

  test('sorting functionality works', async ({ page }) => {
    // Change sort to price
    await page.getByTestId('sort-select').selectOption('price');
    
    // Verify sort option is selected
    await expect(page.getByTestId('sort-select')).toHaveValue('price');
  });

  test('add to cart functionality', async ({ page }) => {
    // Check initial cart count
    await expect(page.getByTestId('cart-count')).toContainText('0');
    
    // Add first product to cart
    await page.getByTestId('add-to-cart-1').click();
    
    // Check cart count increased
    await expect(page.getByTestId('cart-count')).toContainText('1');
    
    // Button should now show "Remove"
    await expect(page.getByTestId('add-to-cart-1')).toContainText('Remove');
    
    // Click remove
    await page.getByTestId('add-to-cart-1').click();
    
    // Cart count should be back to 0
    await expect(page.getByTestId('cart-count')).toContainText('0');
  });

  test('search functionality is present', async ({ page }) => {
    await expect(page.getByTestId('search-title')).toBeVisible();
    await expect(page.getByTestId('search-input')).toBeVisible();
    await expect(page.getByTestId('search-button')).toBeVisible();
    
    // Test search input
    await page.getByTestId('search-input').fill('headphones');
    await expect(page.getByTestId('search-input')).toHaveValue('headphones');
  });

  test('product information is displayed correctly', async ({ page }) => {
    // Check first product details
    await expect(page.getByTestId('product-name-1')).toContainText('Wireless Headphones');
    await expect(page.getByTestId('product-category-1')).toContainText('Electronics');
    await expect(page.getByTestId('product-price-1')).toContainText('$99.99');
    await expect(page.getByTestId('product-stock-1')).toContainText('In Stock');
  });

  test('out of stock products cannot be added to cart', async ({ page }) => {
    // Find out of stock product (Coffee Maker - product 3)
    await expect(page.getByTestId('product-stock-3')).toContainText('Out of Stock');
    
    // Add to cart button should not be present for out of stock items
    await expect(page.getByTestId('add-to-cart-3')).not.toBeVisible();
  });

  test('multiple products can be added to cart', async ({ page }) => {
    // Add multiple products
    await page.getByTestId('add-to-cart-1').click();
    await page.getByTestId('add-to-cart-2').click();
    await page.getByTestId('add-to-cart-4').click();
    
    // Check cart count
    await expect(page.getByTestId('cart-count')).toContainText('3');
  });

  test('category "All" shows all products', async ({ page }) => {
    // Click different category first
    await page.getByTestId('category-electronics').click();
    
    // Then click "All"
    await page.getByTestId('category-all').click();
    
    // All products should be visible
    await expect(page.getByTestId('product-1')).toBeVisible();
    await expect(page.getByTestId('product-2')).toBeVisible();
    await expect(page.getByTestId('product-3')).toBeVisible();
    await expect(page.getByTestId('product-4')).toBeVisible();
    await expect(page.getByTestId('product-5')).toBeVisible();
    await expect(page.getByTestId('product-6')).toBeVisible();
  });
});
