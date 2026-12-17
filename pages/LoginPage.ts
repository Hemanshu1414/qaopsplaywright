import { Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  private get usernameInput() {
    return this.page.getByRole('textbox', { name: 'Username' });
  }

  private get passwordInput() {
    return this.page.getByRole('textbox', { name: 'Password' });
  }

  private get loginButton() {
    return this.page.getByRole('button', { name: 'Login' });
  }

  // Navigate to login page
  async navigate() {
    await this.page.goto('/web/index.php/auth/login', {
      waitUntil: 'domcontentloaded',
    });
    await expect(this.usernameInput).toBeVisible();
  }

  // Performs the login action only (no outcome assertion)
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  // Use for valid-login tests and setup
  async loginAndVerifySuccess(username: string, password: string) {
    await this.login(username, password);
    await expect(this.page).toHaveURL(/\/dashboard\/index/);
  }

  // Verify invalid credentials error
  async verifyInvalidCredentials() {
    await expect(
      this.page.getByText('Invalid credentials', { exact: true })
    ).toBeVisible();
  }

  // Verify required field validation
  async verifyRequiredFields(expectedCount: number) {
    await expect(
      this.page.getByText('Required', { exact: true })
    ).toHaveCount(expectedCount);
  }
}