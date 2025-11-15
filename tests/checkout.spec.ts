import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { TestUsers, TestCustomerInfo, TestConstants } from '../config/test-data';

/**
 * Test Scenarios Covered:
 * 1. Complete checkout flow with 3 random products
 * 2. Product selection and cart functionality verification
 * 3. Product details display and validation
 * 4. Cart badge incremental updates
 * 5. Product price consistency across pages
 * 6. Checkout overview details verification
 * 7. Order summary calculations
 * 8. Navigation flow between pages
 */

test.describe('SauceDemo Checkout Flow', () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to application before each test
    const loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should successfully complete checkout with 3 random products', async ({ page }) => {
    // Initialize page objects
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    // Test Step 1: Login
    await test.step('Login to application', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
    });

    // Test Step 2: Select Products
    let selectedProductNames: string[] = [];
    await test.step('Select 3 random products and add to cart', async () => {
      selectedProductNames = await productsPage.selectRandomProducts(
        TestConstants.EXPECTED_CART_ITEMS
      );
      
      // Verify products were selected
      expect(selectedProductNames).toHaveLength(TestConstants.EXPECTED_CART_ITEMS);
      
      // Verify all products are unique
      expect(new Set(selectedProductNames).size).toBe(TestConstants.EXPECTED_CART_ITEMS);
      
      // Verify cart badge shows correct count
      await productsPage.verifyCartBadgeCount(TestConstants.EXPECTED_CART_ITEMS);
    });

    // Test Step 3: Verify Cart
    await test.step('Navigate to cart and verify products', async () => {
      await productsPage.goToCart();
      
      // Verify cart contains expected number of items
      await cartPage.verifyCartItemCount(TestConstants.EXPECTED_CART_ITEMS);
      
      // Get product names from cart
      const cartProductNames = await cartPage.getCartProductNames();
      
      // Verify cart contains the selected products (using selectedProductNames from step 2)
      await cartPage.verifyCartContainsProducts(selectedProductNames);
      
      // Verify cart is not empty
      await cartPage.verifyCartIsNotEmpty();
    });

    // Test Step 4: Complete Checkout
    await test.step('Complete checkout process', async () => {
      // Proceed to checkout
      await cartPage.proceedToCheckout();
      
      // Fill checkout information
      await checkoutPage.fillCheckoutInformation(
        TestCustomerInfo.FIRST_NAME,
        TestCustomerInfo.LAST_NAME,
        TestCustomerInfo.POSTAL_CODE
      );
      
      // Continue to overview
      await checkoutPage.continueToOverview();
      
      // Verify checkout overview
      await checkoutPage.verifyCheckoutOverview();
      
      // Verify items are displayed in overview
      await checkoutPage.verifyItemsInOverview(TestConstants.EXPECTED_CART_ITEMS);
      
      // Get and verify summary values
      const summaryValues = await checkoutPage.getSummaryValues();
      expect(summaryValues.subtotal).toBeTruthy();
      expect(summaryValues.tax).toBeTruthy();
      expect(summaryValues.total).toBeTruthy();
      
      // Complete checkout
      await checkoutPage.finishCheckout();
      
      // Verify checkout completion
      await checkoutPage.verifyCheckoutComplete(TestConstants.EXPECTED_SUCCESS_MESSAGE);
      
      const completionMessage = await checkoutPage.getCompletionMessage();
      expect(completionMessage).toContain(TestConstants.EXPECTED_SUCCESS_MESSAGE);
    });
  });

  test('should verify product selection and cart functionality', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

  // Login
    await test.step('Login to application', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
    });

    // Verify products page is loaded
    await test.step('Verify products page is displayed', async () => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });

    // Select products
    await test.step('Select 3 random products', async () => {
      const selectedProductNames = await productsPage.selectRandomProducts(
        TestConstants.EXPECTED_CART_ITEMS
      );
      
      expect(selectedProductNames.length).toBe(TestConstants.EXPECTED_CART_ITEMS);
      expect(new Set(selectedProductNames).size).toBe(TestConstants.EXPECTED_CART_ITEMS); // Verify unique products
    });

    // Verify cart
    await test.step('Verify cart contents', async () => {
      await productsPage.goToCart();
      await cartPage.verifyCartItemCount(TestConstants.EXPECTED_CART_ITEMS);
      
      const cartProductNames = await cartPage.getCartProductNames();
      expect(cartProductNames.length).toBe(TestConstants.EXPECTED_CART_ITEMS);
      
      // Verify all items have names
      cartProductNames.forEach(name => {
        expect(name).toBeTruthy();
        expect(name.length).toBeGreaterThan(0);
      });
    });
  });

  test('should verify product details are displayed correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await test.step('Login to application', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
    });

    await test.step('Verify products page displays product information', async () => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);

      // Verify first few products have valid names and prices
      for (let i = 0; i < Math.min(3, productCount); i++) {
        const productName = await productsPage.getProductName(i);
        const productPrice = await productsPage.getProductPrice(i);

        // Verify product name is not empty
        expect(productName).toBeTruthy();
        expect(productName.length).toBeGreaterThan(0);

        // Verify product price is displayed and in correct format
        expect(productPrice).toBeTruthy();
        expect(productPrice).toMatch(/\$\d+\.\d{2}/); // Price format: $XX.XX
      }
    });
  });

  test('should verify cart badge updates incrementally when adding products', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);

    await test.step('Login to application', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
    });

    await test.step('Verify cart badge updates as products are added', async () => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThanOrEqual(3);

      // Add first product
      await productsPage.addProductToCart(0);
      await productsPage.verifyCartBadgeCount(1);

      // Add second product
      await productsPage.addProductToCart(1);
      await productsPage.verifyCartBadgeCount(2);

      // Add third product
      await productsPage.addProductToCart(2);
      await productsPage.verifyCartBadgeCount(3);
    });
  });

  test('should verify product prices are consistent between products page and cart', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    await test.step('Login to application', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
    });

    await test.step('Capture product prices from products page', async () => {
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThanOrEqual(3);

      // Select 3 products and capture their prices
      const selectedIndices = [0, 1, 2];
      const productPrices: string[] = [];

      for (const index of selectedIndices) {
        const price = await productsPage.getProductPrice(index);
        productPrices.push(price);
        await productsPage.addProductToCart(index);
      }

      // Navigate to cart and verify prices match
      await productsPage.goToCart();
      const cartPrices = await cartPage.getCartProductPrices();

      // Verify prices match
      expect(cartPrices.length).toBe(productPrices.length);
      expect(cartPrices.sort()).toEqual(productPrices.sort());
    });
  });

  test('should verify checkout overview displays all order details correctly', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await test.step('Login and add products to cart', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();

      await productsPage.selectRandomProducts(TestConstants.EXPECTED_CART_ITEMS);
      await productsPage.goToCart();
    });

    await test.step('Proceed to checkout and fill information', async () => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillCheckoutInformation(
        TestCustomerInfo.FIRST_NAME,
        TestCustomerInfo.LAST_NAME,
        TestCustomerInfo.POSTAL_CODE
      );
      await checkoutPage.continueToOverview();
    });

    await test.step('Verify checkout overview displays all required information', async () => {
      // Verify overview page is displayed
      await checkoutPage.verifyCheckoutOverview();

      // Verify items are displayed
      await checkoutPage.verifyItemsInOverview(TestConstants.EXPECTED_CART_ITEMS);

      // Verify summary values are present and valid
      const summaryValues = await checkoutPage.getSummaryValues();
      
      expect(summaryValues.subtotal).toBeTruthy();
      expect(summaryValues.subtotal).toContain('Item total');
      
      expect(summaryValues.tax).toBeTruthy();
      expect(summaryValues.tax).toContain('Tax');
      
      expect(summaryValues.total).toBeTruthy();
      expect(summaryValues.total).toContain('Total');
    });
  });

  test('should verify order summary calculations are correct', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await test.step('Login and add products to cart', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();

      await productsPage.selectRandomProducts(TestConstants.EXPECTED_CART_ITEMS);
      await productsPage.goToCart();
    });

    await test.step('Navigate to checkout overview', async () => {
      await cartPage.proceedToCheckout();
      await checkoutPage.fillCheckoutInformation(
        TestCustomerInfo.FIRST_NAME,
        TestCustomerInfo.LAST_NAME,
        TestCustomerInfo.POSTAL_CODE
      );
      await checkoutPage.continueToOverview();
    });

    await test.step('Verify order summary calculations', async () => {
      const summaryValues = await checkoutPage.getSummaryValues();

      // Extract numeric values from summary strings
      const extractPrice = (text: string): number => {
        const match = text.match(/\$(\d+\.\d{2})/);
        return match ? parseFloat(match[1]) : 0;
      };

      const subtotal = extractPrice(summaryValues.subtotal);
      const tax = extractPrice(summaryValues.tax);
      const total = extractPrice(summaryValues.total);

      // Verify all values are positive
      expect(subtotal).toBeGreaterThan(0);
      expect(tax).toBeGreaterThan(0);
      expect(total).toBeGreaterThan(0);

      // Verify total equals subtotal + tax (with small tolerance for rounding)
      const calculatedTotal = subtotal + tax;
      expect(Math.abs(total - calculatedTotal)).toBeLessThan(0.01);
    });
  });

  test('should verify navigation flow between all pages', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await test.step('Verify login navigation', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();
      expect(page.url()).toContain('inventory.html');
    });

    await test.step('Verify navigation to cart', async () => {
      await productsPage.selectRandomProducts(TestConstants.EXPECTED_CART_ITEMS);
      await productsPage.goToCart();
      expect(page.url()).toContain('cart.html');
    });

    await test.step('Verify navigation to checkout', async () => {
      await cartPage.proceedToCheckout();
      expect(page.url()).toContain('checkout-step-one.html');
    });

    await test.step('Verify navigation to checkout overview', async () => {
      await checkoutPage.fillCheckoutInformation(
        TestCustomerInfo.FIRST_NAME,
        TestCustomerInfo.LAST_NAME,
        TestCustomerInfo.POSTAL_CODE
      );
      await checkoutPage.continueToOverview();
      expect(page.url()).toContain('checkout-step-two.html');
    });

    await test.step('Verify navigation to completion page', async () => {
      await checkoutPage.finishCheckout();
      expect(page.url()).toContain('checkout-complete.html');
    });
  });

  test('should verify all UI elements are visible and functional', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);

    await test.step('Login and verify products page elements', async () => {
      await loginPage.login(
        TestUsers.STANDARD_USER.username,
        TestUsers.STANDARD_USER.password
      );
      await loginPage.verifyLoginSuccess();

      // Verify cart link is visible
      const cartLink = page.locator('.shopping_cart_link');
      await expect(cartLink).toBeVisible();

      // Verify products are displayed
      const productCount = await productsPage.getProductCount();
      expect(productCount).toBeGreaterThan(0);
    });

    await test.step('Verify cart page elements', async () => {
      await productsPage.selectRandomProducts(TestConstants.EXPECTED_CART_ITEMS);
      await productsPage.goToCart();

      // Verify checkout button is visible
      const checkoutButton = page.locator('[data-test="checkout"]');
      await expect(checkoutButton).toBeVisible();

      // Verify continue shopping button is visible
      const continueShoppingButton = page.locator('[data-test="continue-shopping"]');
      await expect(continueShoppingButton).toBeVisible();
    });

    await test.step('Verify checkout page elements', async () => {
      await cartPage.proceedToCheckout();

      // Verify input fields are visible
      await expect(page.locator('[data-test="firstName"]')).toBeVisible();
      await expect(page.locator('[data-test="lastName"]')).toBeVisible();
      await expect(page.locator('[data-test="postalCode"]')).toBeVisible();
      await expect(page.locator('[data-test="continue"]')).toBeVisible();
      await expect(page.locator('[data-test="cancel"]')).toBeVisible();
    });
  });
});
