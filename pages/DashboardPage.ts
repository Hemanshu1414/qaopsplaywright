import { Page, expect } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  // Verify successful login
  async verifyDashboard() {

    await expect(this.page).toHaveURL(
      /\/dashboard\/index/
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'Dashboard',
        exact: true
      })
    ).toBeVisible();
  }

  // Logout functionality
  async logout() {

    await this.page
      .locator('.oxd-userdropdown-tab')
      .click();

    await this.page
      .getByRole('menuitem', {
        name: 'Logout'
      })
      .click();

    await expect(this.page).toHaveURL(
      /\/auth\/login/
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'Login'
      })
    ).toBeVisible();

  }

}