import { test } from '../../fixtures/pageFixtures';

import { AdminPage } from '../../pages/AdminPage';

import {
  USERNAME,
  PASSWORD
} from '../../utils/constants';

test.describe('Dashboard Tests', {
  tag: '@smoke'
}, () => {

  test.beforeEach(
    async ({ loginPage, dashboardPage }) => {
      await loginPage.navigate();
      await loginPage.login(USERNAME, PASSWORD);
      await dashboardPage.verifyDashboard();
    }
  );

  test(
    'DASH-002 - Verify sidebar navigation links are visible',
    async ({ dashboardPage }) => {
      await dashboardPage.verifySidebarNavigation();
    }
  );

  test(
    'DASH-003 - Verify Dashboard widget titles are visible',
    async ({ dashboardPage }) => {
      await dashboardPage.verifyDashboardWidgets();
    }
  );

  test(
    'DASH-004 - Search for Admin and restore sidebar navigation',
    async ({ dashboardPage }) => {
      await dashboardPage.searchSidebarModule('Admin');
    }
  );

  test(
    'DASH-005 - Navigate to Admin module',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.navigateToAdmin();
    }
  );

});
