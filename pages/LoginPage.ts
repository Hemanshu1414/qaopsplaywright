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
    await expect(this.usernameInput).toBeVisible({
      timeout: 10000
    });
  }

  async verifyLoginFormVisible() {
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  // Waits for authentication to respond without asserting its outcome.
  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);

    if (!username || !password) {
      await this.loginButton.click();
      return;
    }

    await Promise.all([
      this.page.waitForResponse(response =>
        response.url().endsWith('/auth/validate') &&
        response.request().method() === 'POST'
      ),
      this.loginButton.click()
    ]);
  }

  // Use for valid-login tests and setup
  async loginAndVerifySuccess(username: string, password: string) {
    await this.login(username, password);
    await expect(this.page).toHaveURL(/\/dashboard\/index/, {
      timeout: 10000
    });
    await this.page.waitForLoadState('domcontentloaded');
  }

  // Verify invalid credentials error
  async verifyInvalidCredentials() {
    await expect(
      this.page.getByRole('alert')
    ).toContainText('Invalid credentials', {
      timeout: 10000
    });
  }

  // Verify required field validation
  async verifyRequiredFields(expectedCount: number) {
    await expect(
      this.page.getByText('Required', { exact: true })
    ).toHaveCount(expectedCount);
  }
}