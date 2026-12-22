import { test, expect } from '../../fixtures/pageFixtures';

import { LoginPage } from '../../pages/LoginPage';

import { DashboardPage } from '../../pages/DashboardPage';

import {
  USERNAME,
  PASSWORD
} from '../../utils/constants';

test.describe('Logout Functionality', {
  tag: '@smoke'
}, () => {

  test('TC_LOGIN_08 - Successful Logout @smoke',
    async ({ page }) => {

      const loginPage = new LoginPage(page);

      const dashboardPage = new DashboardPage(page);

      await loginPage.navigate();

      await loginPage.login(
        USERNAME,
        PASSWORD
      );

      await dashboardPage.verifyDashboard();

      await dashboardPage.logout();

      await expect(page).toHaveURL(/\/auth\/login/);

    });

});