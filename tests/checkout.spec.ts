import { test, expect } from '@playwright/test';
import { SauceDemoPage } from '../pages/sauceDemoPage';

test('Select 3 random items, assert names, and checkout', async ({ page }) => {
  const sauceDemo = new SauceDemoPage(page);

  await page.goto('https://www.saucedemo.com/');

  // Login
  await sauceDemo.login('standard_user', 'secret_sauce');

  // Selecting 3 random products and getting their names
  const selectedProductNames = await sauceDemo.selectRandomProducts(3);

  // Click on cart and verify 3 items if added
  await sauceDemo.goToCart();

  // Fetch product names in the cart
  const cartProductNames = await sauceDemo.getCartProductNames();

  // Assert selected products with the cart products
  expect(cartProductNames.sort()).toEqual(selectedProductNames.sort());

  // Checkout
  await sauceDemo.checkout('Nihar', 'Ranjan', '560100');

  // Finishing checkout
  await sauceDemo.finishCheckout();
});
