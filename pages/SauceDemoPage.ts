import { Page, Locator, expect } from '@playwright/test';

export class SauceDemoPage {
  readonly page: Page;
  readonly itemsLocator: Locator;
  readonly cartLink: Locator;
  readonly checkoutButton: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly summaryInfo: Locator;
  readonly finishButton: Locator;
  readonly completeHeader: Locator;

  constructor(page: Page) {
    this.page = page;
    this.itemsLocator = page.locator('.inventory_item');
    this.cartLink = page.locator('.shopping_cart_link');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.summaryInfo = page.locator('.summary_info');
    this.finishButton = page.locator('[data-test="finish"]');
    this.completeHeader = page.locator('.complete-header');
  }

  async login(username: string, password: string) {
    await this.page.fill('#user-name', username);
    await this.page.fill('#password', password);
    await this.page.click('#login-button');
    await expect(this.page.locator('.inventory_list')).toBeVisible();
  }

  async getProductCount() {
    return await this.itemsLocator.count();
  }

  async selectRandomProducts(numberOfProducts: number) {
    const count = await this.getProductCount();
    const indices = new Set<number>();
    while (indices.size < numberOfProducts) {
      indices.add(Math.floor(Math.random() * count));
    }
    const randomIndices = Array.from(indices);

    const selectedNames: string[] = [];
    for (const i of randomIndices) {
      const name = await this.itemsLocator.nth(i).locator('.inventory_item_name').innerText();
      selectedNames.push(name.trim());
      await this.itemsLocator.nth(i).locator('button:has-text("Add to cart")').click();
      await this.page.waitForTimeout(2000); 
    }
    return selectedNames;
  }

  async goToCart() {
    await this.cartLink.click();
    await expect(this.page.locator('.cart_item')).toHaveCount(3);
    await this.page.waitForTimeout(2000);
  }

  async getCartProductNames() {
    const cartItems = this.page.locator('.cart_item .inventory_item_name');
    const count = await cartItems.count();
    const names: string[] = [];
    for (let i = 0; i < count; i++) {
      const name = await cartItems.nth(i).innerText();
      names.push(name.trim());
    }
    return names;
  }

  async checkout(firstName: string, lastName: string, postalCode: string) {
    await this.checkoutButton.click();
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
    await this.page.waitForTimeout(2000);
    await this.continueButton.click();
    await expect(this.summaryInfo).toBeVisible();
  }

  async finishCheckout() {
    await this.finishButton.click();
    await this.page.waitForTimeout(1000);
    await expect(this.completeHeader).toContainText('Thank you for your order');
    await this.page.waitForTimeout(2000);
  }
}
