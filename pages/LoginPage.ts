import { Page, expect } from '@playwright/test';

/**
 * Login Page Object Model
 */
export class LoginPage {
  readonly page: Page;

  // Locators
  private readonly usernameInput = () => this.page.locator('#user-name');
  private readonly passwordInput = () => this.page.locator('#password');
  private readonly loginButton = () => this.page.locator('#login-button');
  private readonly inventoryList = () => this.page.locator('.inventory_list');

  constructor(page: Page) {
    this.page = page;
  }

  //Navigate to SauceDemo login page
  async goto(): Promise<void> {
    await this.page.goto('https://www.saucedemo.com/');
  }

  //Perform login with credentials
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput().fill(username);
    await this.passwordInput().fill(password);
    await this.loginButton().click();
    
    // Verify successful login by checking inventory page is loaded
    await expect(this.inventoryList()).toBeVisible({ timeout: 10000 });
  }

  //Verify user is logged in successfully
  async verifyLoginSuccess(): Promise<void> {
    await expect(this.inventoryList()).toBeVisible();
    await expect(this.page).toHaveURL(/.*inventory\.html/);
  }
}

