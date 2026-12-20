import { Page, expect } from '@playwright/test';

export class DashboardPage {

  constructor(private page: Page) {}

  private get sidebarNavigation() {
    return this.page.getByRole('navigation', {
      name: 'Sidepanel'
    });
  }

  private get sidebarSearchInput() {
    return this.sidebarNavigation.getByRole('textbox', {
      name: 'Search'
    });
  }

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

  async verifySidebarNavigation() {
    const navigationItems = [
      'Admin',
      'PIM',
      'Leave',
      'Time',
      'Recruitment',
      'My Info',
      'Performance',
      'Dashboard',
      'Directory',
      'Maintenance',
      'Claim',
      'Buzz'
    ];

    for (const item of navigationItems) {
      await expect(
        this.sidebarNavigation.getByRole('link', {
          name: item,
          exact: true
        })
      ).toBeVisible();
    }
  }

  async verifyDashboardWidgets() {
    const widgetTitles = [
      'Time at Work',
      'My Actions',
      'Quick Launch',
      'Buzz Latest Posts',
      'Employees on Leave Today',
      'Employee Distribution by Sub Unit',
      'Employee Distribution by Location'
    ];

    for (const title of widgetTitles) {
      await expect(
        this.page.getByText(title, {
          exact: true
        })
      ).toBeVisible();
    }
  }

  async searchSidebarModule(moduleName: string) {
    await this.sidebarSearchInput.fill(moduleName);

    await expect(
      this.sidebarNavigation.getByRole('link', {
        name: moduleName,
        exact: true
      })
    ).toBeVisible();

    await this.sidebarSearchInput.clear();
    await this.verifySidebarNavigation();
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