import { Page, expect } from '@playwright/test';

import { BasePage } from './BasePage';

export class AdminPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async navigateToAdmin() {

    await this.page.getByRole('link', {
      name: 'Admin'
    }).click();

    await expect(this.page).toHaveURL(
      /\/admin\//
    );

  }

  async clickAddUser() {

    await this.page.getByRole('button', {
      name: 'Add'
    }).click();

    await expect(
      this.page.getByRole('heading', {
        name: 'Add User'
      })
    ).toBeVisible();

  }

}