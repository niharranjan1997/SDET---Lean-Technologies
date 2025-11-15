import { Page, Locator, expect } from '@playwright/test';

/**
 * Checkout Page Object Model
 */
export class CheckoutPage {
  readonly page: Page;

  // Step One Locators
  private readonly firstNameInput = () => this.page.locator('[data-test="firstName"]');
  private readonly lastNameInput = () => this.page.locator('[data-test="lastName"]');
  private readonly postalCodeInput = () => this.page.locator('[data-test="postalCode"]');
  private readonly continueButton = () => this.page.locator('[data-test="continue"]');
  private readonly cancelButton = () => this.page.locator('[data-test="cancel"]');

  // Step Two Locators
  private readonly summaryInfo = () => this.page.locator('.summary_info');
  private readonly summarySubtotal = () => this.page.locator('.summary_subtotal_label');
  private readonly summaryTax = () => this.page.locator('.summary_tax_label');
  private readonly summaryTotal = () => this.page.locator('.summary_total_label');
  private readonly cartItems = () => this.page.locator('.cart_item');
  private readonly finishButton = () => this.page.locator('[data-test="finish"]');

  // Step Three Locators (Complete)
  private readonly completeHeader = () => this.page.locator('.complete-header');
  private readonly completeText = () => this.page.locator('.complete-text');
  private readonly backHomeButton = () => this.page.locator('[data-test="back-to-products"]');

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Fill checkout information (Step One)
   */
  async fillCheckoutInformation(
    firstName: string,
    lastName: string,
    postalCode: string
  ): Promise<void> {
    await this.firstNameInput().fill(firstName);
    await this.lastNameInput().fill(lastName);
    await this.postalCodeInput().fill(postalCode);
  }

  /**
   * Proceed to checkout overview (Step Two)
   */
  async continueToOverview(): Promise<void> {
    await this.continueButton().click();
    await expect(this.page).toHaveURL(/.*checkout-step-two\.html/);
    await expect(this.summaryInfo()).toBeVisible();
  }

  /**
   * Verify checkout overview page is displayed
   */
  async verifyCheckoutOverview(): Promise<void> {
    await expect(this.summaryInfo()).toBeVisible();
    await expect(this.summarySubtotal()).toBeVisible();
    await expect(this.summaryTax()).toBeVisible();
    await expect(this.summaryTotal()).toBeVisible();
  }

  /**
   * Get summary values from checkout overview
   */
  async getSummaryValues(): Promise<{
    subtotal: string;
    tax: string;
    total: string;
  }> {
    const subtotal = await this.summarySubtotal().innerText();
    const tax = await this.summaryTax().innerText();
    const total = await this.summaryTotal().innerText();

    return {
      subtotal: subtotal.trim(),
      tax: tax.trim(),
      total: total.trim(),
    };
  }

  /**
   * Verify items are displayed in checkout overview
   */
  async verifyItemsInOverview(expectedCount: number): Promise<void> {
    await expect(this.cartItems()).toHaveCount(expectedCount);
  }

  /**
   * Complete the checkout process
   */
  async finishCheckout(): Promise<void> {
    await this.finishButton().click();
    await expect(this.page).toHaveURL(/.*checkout-complete\.html/);
  }

  /**
   * Verify checkout completion
   */
  async verifyCheckoutComplete(expectedMessage: string): Promise<void> {
    await expect(this.completeHeader()).toBeVisible();
    await expect(this.completeHeader()).toContainText(expectedMessage);
    await expect(this.completeText()).toBeVisible();
    await expect(this.backHomeButton()).toBeVisible();
  }

  /**
   * Get completion message
   */
  async getCompletionMessage(): Promise<string> {
    return (await this.completeHeader().innerText()).trim();
  }
}

