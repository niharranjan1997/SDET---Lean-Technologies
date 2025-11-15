import { Page, Locator, expect } from "@playwright/test";

/**
 * Cart Page Object Model
 */
export class CartPage {
  readonly page: Page;

  // Locators
  private readonly cartItems = () => this.page.locator(".cart_item");
  private readonly cartItemName = (index: number) =>
    this.cartItems().nth(index).locator(".inventory_item_name");
  private readonly cartItemPrice = (index: number) =>
    this.cartItems().nth(index).locator(".inventory_item_price");
  private readonly checkoutButton = () =>
    this.page.locator('[data-test="checkout"]');
  private readonly continueShoppingButton = () =>
    this.page.locator('[data-test="continue-shopping"]');

  constructor(page: Page) {
    this.page = page;
  }

  //Get count of items in cart
  async getCartItemCount(): Promise<number> {
    return await this.cartItems().count();
  }

  //Get all product names from cart
  async getCartProductNames(): Promise<string[]> {
    const count = await this.getCartItemCount();
    const names: string[] = [];

    for (let i = 0; i < count; i++) {
      const name = await this.cartItemName(i).innerText();
      names.push(name.trim());
    }

    return names;
  }

  //Get all product prices from cart
  async getCartProductPrices(): Promise<string[]> {
    const count = await this.getCartItemCount();
    const prices: string[] = [];

    for (let i = 0; i < count; i++) {
      const price = await this.cartItemPrice(i).innerText();
      prices.push(price.trim());
    }

    return prices;
  }

  //Verify cart contains expected number of items
  async verifyCartItemCount(expectedCount: number): Promise<void> {
    await expect(this.cartItems()).toHaveCount(expectedCount);
  }

  //Verify cart contains specific product names
  async verifyCartContainsProducts(
    expectedProductNames: string[]
  ): Promise<void> {
    const cartProductNames = await this.getCartProductNames();

    expect(cartProductNames.length).toBe(expectedProductNames.length);
    expect(cartProductNames.sort()).toEqual(expectedProductNames.sort());
  }

  //Clicking checkout button
  async proceedToCheckout(): Promise<void> {
    await this.checkoutButton().click();
    await expect(this.page).toHaveURL(/.*checkout-step-one\.html/);
  }

  // Verify cart is not empty
  async verifyCartIsNotEmpty(): Promise<void> {
    const count = await this.getCartItemCount();
    expect(count).toBeGreaterThan(0);
  }
}
