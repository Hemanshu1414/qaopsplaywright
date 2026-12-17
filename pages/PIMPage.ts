import { Page, expect } from '@playwright/test';

import { BasePage } from './BasePage';

export class PIMPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  async navigateToPIM() {

    await this.page.getByRole('link', {
      name: 'PIM'
    }).click();

    await expect(this.page).toHaveURL(
      /\/pim\//
    );

  }

  async navigateToAddEmployee() {

    await this.page.getByRole('link', {
      name: 'Add Employee'
    }).click();

    await expect(
      this.page.getByRole('heading', {
        name: 'Add Employee'
      })
    ).toBeVisible();

  }

  async addEmployee(
    firstName: string,
    lastName: string
  ) {

    await this.page
      .getByPlaceholder('First Name')
      .fill(firstName);

    await this.page
      .getByPlaceholder('Last Name')
      .fill(lastName);

    await this.page.getByRole('button', {
      name: 'Save'
    }).click();

  }

}