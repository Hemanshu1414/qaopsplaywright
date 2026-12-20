import { Page, expect } from '@playwright/test';

import { BasePage } from './BasePage';

export class AdminPage extends BasePage {

  constructor(page: Page) {
    super(page);
  }

  private get usernameFilterGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Username\b/
    });
  }

  private get userRoleFilterGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^User Role\b/
    });
  }

  private get employeeNameFilterGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Employee Name\b/
    });
  }

  private get statusFilterGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Status\b/
    });
  }

  private get usernameFilter() {
    return this.usernameFilterGroup.getByRole('textbox');
  }

  private get userRoleFilter() {
    return this.userRoleFilterGroup.getByText('-- Select --', {
      exact: true
    });
  }

  private get employeeNameFilter() {
    return this.employeeNameFilterGroup.getByPlaceholder('Type for hints...');
  }

  private get statusFilter() {
    return this.statusFilterGroup.getByText('-- Select --', {
      exact: true
    });
  }

  private get searchButton() {
    return this.page.getByRole('button', {
      name: 'Search',
      exact: true
    });
  }

  private get resetButton() {
    return this.page.getByRole('button', {
      name: 'Reset',
      exact: true
    });
  }

  private get userTable() {
    return this.page.getByRole('table');
  }

  private get usernameColumnHeader() {
    return this.userTable.getByRole('columnheader', {
      name: /^Username/
    });
  }

  private get usernameSortControl() {
    return this.usernameColumnHeader.locator('.oxd-table-header-sort-icon');
  }

  private get usernameSortMenu() {
    return this.usernameColumnHeader.getByRole('menu');
  }

  private get addUserRoleFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^User Role/
    });
  }

  private get addEmployeeNameFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Employee Name/
    });
  }

  private get addStatusFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Status/
    });
  }

  private get addUsernameFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Username/
    });
  }

  private get addPasswordFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Password/
    });
  }

  private get addConfirmPasswordFieldGroup() {
    return this.page.locator('.oxd-input-group').filter({
      hasText: /^Confirm Password/
    });
  }

  private get addUserRoleField() {
    return this.addUserRoleFieldGroup.getByText('-- Select --', {
      exact: true
    });
  }

  private get addEmployeeNameField() {
    return this.addEmployeeNameFieldGroup.getByPlaceholder('Type for hints...');
  }

  private get addStatusField() {
    return this.addStatusFieldGroup.getByText('-- Select --', {
      exact: true
    });
  }

  private get addUsernameField() {
    return this.addUsernameFieldGroup.getByRole('textbox');
  }

  private get addPasswordField() {
    return this.addPasswordFieldGroup.getByRole('textbox');
  }

  private get addConfirmPasswordField() {
    return this.addConfirmPasswordFieldGroup.getByRole('textbox');
  }

  async navigateToAdmin() {

    await this.page.getByRole('link', {
      name: 'Admin'
    }).click();

    await expect(this.page).toHaveURL(
      /\/admin\//
    );

  }

  async verifyUserManagementPage() {
    await expect(this.page).toHaveURL(
      /\/admin\/viewSystemUsers(?:[?#].*)?$/
    );

    await expect(
      this.page.getByRole('heading', {
        name: 'System Users',
        exact: true
      })
    ).toBeVisible();
  }

  async verifySearchFilters() {
    await expect(this.usernameFilter).toBeVisible();
    await expect(this.userRoleFilter).toBeVisible();
    await expect(this.employeeNameFilter).toBeVisible();
    await expect(this.statusFilter).toBeVisible();
    await expect(this.searchButton).toBeVisible();
    await expect(this.resetButton).toBeVisible();
  }

  async verifyUserTableColumns() {
    const columnHeaders = this.userTable.getByRole('columnheader');

    await expect(this.userTable).toBeVisible();
    await expect(columnHeaders).toHaveCount(6);
    await expect(
      columnHeaders.first().getByRole('checkbox')
    ).toBeVisible();

    for (const columnName of [
      'Username',
      'User Role',
      'Employee Name',
      'Status',
      'Actions'
    ]) {
      await expect(
        this.userTable.getByRole('columnheader', {
          name: columnName,
          exact: false
        })
      ).toBeVisible();
    }
  }

  async searchUserByUsername(username: string) {
    await this.usernameFilter.fill(username);
    await this.searchButton.click();
  }

  async verifySearchResultUsername(username: string) {
    const matchingRow = this.userTable
      .getByRole('row')
      .filter({ hasText: username })
      .first();

    await expect(
      matchingRow.getByRole('cell').nth(1)
    ).toHaveText(username);
  }

  async verifyNoSearchResults() {
    // The same text may also appear in the transient notification.
    await expect(
      this.page.getByText('No Records Found', {
        exact: true
      }).first()
    ).toBeVisible();

    await expect(
      this.userTable.getByRole('row').nth(1)
    ).toHaveCount(0);
  }

  async verifyUserRoleOptions() {
    await this.userRoleFilter.click();

    const options = this.userRoleFilterGroup.getByRole('listbox');
    await expect(
    options.getByRole('option', {
      name: 'Admin',
      exact: true
    })
    ).toBeVisible();
    await expect(
    options.getByRole('option', {
      name: 'ESS',
      exact: true
    })
    ).toBeVisible();

    await this.page.keyboard.press('Escape');
    await expect(options).toBeHidden();
  }

  async verifyStatusOptions() {
    await this.statusFilter.click();

    const options = this.statusFilterGroup.getByRole('listbox');
    await expect(
    options.getByRole('option', {
      name: 'Enabled',
      exact: true
    })
    ).toBeVisible();
    await expect(
    options.getByRole('option', {
      name: 'Disabled',
      exact: true
    })
    ).toBeVisible();

    await this.page.keyboard.press('Escape');
    await expect(options).toBeHidden();
  }

  async verifyUsernameColumnSorting() {
    await this.selectUsernameSortDirection('Ascending');
    await this.verifyVisibleUsernamesSorted('ascending');

    await this.selectUsernameSortDirection('Descending');
    await this.verifyVisibleUsernamesSorted('descending');
  }

  async verifyAddUserFormFields() {
    await expect(this.addUserRoleField).toBeVisible();
    await expect(this.addEmployeeNameField).toBeVisible();
    await expect(this.addStatusField).toBeVisible();
    await expect(this.addUsernameField).toBeVisible();
    await expect(this.addPasswordField).toBeVisible();
    await expect(this.addConfirmPasswordField).toBeVisible();
    await expect(
    this.page.getByRole('button', {
      name: 'Save',
      exact: true
    })
    ).toBeVisible();
    await expect(
    this.page.getByRole('button', {
      name: 'Cancel',
      exact: true
    })
    ).toBeVisible();
  }

  async cancelAddUser() {
    await this.page.getByRole('button', {
    name: 'Cancel',
    exact: true
    }).click();
  }

  async resetSearchFilters() {
    await this.resetButton.click();

    await expect(this.usernameFilter).toHaveValue('');
    await expect(this.userRoleFilter).toHaveText('-- Select --');
    await expect(this.employeeNameFilter).toHaveValue('');
    await expect(this.statusFilter).toHaveText('-- Select --');
    await expect(
      this.userTable.getByRole('row').nth(1)
    ).toBeVisible();
  }

  private async selectUsernameSortDirection(
    direction: 'Ascending' | 'Descending'
  ) {
    await this.usernameSortControl.click();
    await expect(this.usernameSortMenu).toBeVisible();
    await this.usernameSortMenu.getByText(direction, {
      exact: true
    }).click();
  }

  private async verifyVisibleUsernamesSorted(
    direction: 'ascending' | 'descending'
  ) {
    const rows = this.userTable.getByRole('row');
    const rowCount = await rows.count();
    const usernames: string[] = [];

    for (let index = 1; index < rowCount; index += 1) {
      usernames.push(
        (await rows.nth(index).getByRole('cell').nth(1).innerText()).trim()
      );
    }

    const collator = new Intl.Collator(undefined, {
      sensitivity: 'base'
    });
    const sortedUsernames = [...usernames].sort((first, second) => (
      direction === 'ascending'
        ? collator.compare(first, second)
        : collator.compare(second, first)
    ));

    expect(usernames).toEqual(sortedUsernames);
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