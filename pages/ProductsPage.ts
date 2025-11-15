import { Page, Locator, expect } from '@playwright/test';

/**
 * Products Page Object Model
 */
export class ProductsPage {
  readonly page: Page;

  // Locators
  private readonly productItems = () => this.page.locator('.inventory_item');
  private readonly productName = (index: number) => 
    this.productItems().nth(index).locator('.inventory_item_name');
  private readonly addToCartButton = (index: number) => 
    this.productItems().nth(index).locator('button:has-text("Add to cart")');
  private readonly removeFromCartButton = (index: number) => 
    this.productItems().nth(index).locator('button:has-text("Remove")');
  private readonly cartBadge = () => this.page.locator('.shopping_cart_badge');
  private readonly cartLink = () => this.page.locator('.shopping_cart_link');

  constructor(page: Page) {
    this.page = page;
  }

  //Get total number of products available
  async getProductCount(): Promise<number> {
    return await this.productItems().count();
  }

  //Get product name by index
  async getProductName(index: number): Promise<string> {
    return (await this.productName(index).innerText()).trim();
  }

  //Get product price by index
  async getProductPrice(index: number): Promise<string> {
    const priceElement = this.productItems().nth(index).locator('.inventory_item_price');
    return (await priceElement.innerText()).trim();
  }

  //Add product to cart by index
  async addProductToCart(index: number): Promise<string> {
    const productName = await this.getProductName(index);
    await this.addToCartButton(index).click();
    
    // Verify button changed to "Remove"
    await expect(this.removeFromCartButton(index)).toBeVisible();
    
    return productName;
  }

  /**
   * Select random products and add them to cart
   * @param count - Number of random products to select
   * @returns Array of selected product names
   */
  async selectRandomProducts(count: number): Promise<string[]> {
    const totalProducts = await this.getProductCount();
    expect(totalProducts).toBeGreaterThanOrEqual(count);

    // Generate unique random indices
    const selectedIndices = new Set<number>();
    while (selectedIndices.size < count) {
      const randomIndex = Math.floor(Math.random() * totalProducts);
      selectedIndices.add(randomIndex);
    }

    const selectedProductNames: string[] = [];
    const indicesArray = Array.from(selectedIndices);

    // Add each selected product to cart
    for (const index of indicesArray) {
      const productName = await this.addProductToCart(index);
      selectedProductNames.push(productName);
    }

    // Verify cart badge shows correct count
    await expect(this.cartBadge()).toHaveText(count.toString());

    return selectedProductNames;
  }

  //Navigate to cart page
  async goToCart(): Promise<void> {
    await this.cartLink().click();
    await expect(this.page).toHaveURL(/.*cart\.html/);
  }

  //Verify cart badge shows expected count
  async verifyCartBadgeCount(expectedCount: number): Promise<void> {
    await expect(this.cartBadge()).toHaveText(expectedCount.toString());
  }
}

