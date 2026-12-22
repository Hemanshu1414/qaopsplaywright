import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  // Locators
  private get usernameInput() {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  private get passwordInput() {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  private get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  // Navigate to Login page
 async navigate(): Promise<void> {
  const loginPath = '/web/index.php/auth/login';

  try {
    const response = await this.page.goto(loginPath, {
      waitUntil: 'domcontentloaded',
    });

    console.log(`Login URL: ${this.page.url()}`);
    console.log(`HTTP status: ${response?.status() ?? 'No response'}`);

    await expect(this.usernameInput).toBeVisible({
      timeout: 10000,
    });

  } catch (error) {
    console.error(`Navigation failed at: ${this.page.url()}`);
    console.error(`Error: ${String(error)}`);
    throw error;
  }
  }

  // Verify login form visibility
  async verifyLoginFormVisible(): Promise<void> {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  // Perform login
  async login(username: string, password: string): Promise<void> {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    // Empty credentials use client-side validation
    if (!username || !password) {
      await this.loginButton.click();
      return;
    }

    // Wait for authentication response
    await Promise.all([
      this.page.waitForResponse(
        response =>
          response.url().endsWith('/auth/validate') &&
          response.request().method() === 'POST'
      ),
      this.loginButton.click(),
    ]);
  }

  // Valid login and Dashboard navigation verification
  async loginAndVerifySuccess(
    username: string,
    password: string
  ): Promise<void> {
    await this.login(username, password);

    await expect(this.page).toHaveURL(
      /\/dashboard\/index/,
      { timeout: 10000 }
    );
  }

  // Invalid credentials verification
  async verifyInvalidCredentials(): Promise<void> {
    await expect(
      this.page.getByRole('alert')
    ).toContainText('Invalid credentials', {
      timeout: 10000,
    });
  }

  // Required field validation
  async verifyRequiredFields(
    expectedCount: number
  ): Promise<void> {
    await expect(
      this.page.getByText('Required', { exact: true })
    ).toHaveCount(expectedCount);
  }
}