
import { test, expect } from '@playwright/test';

import { LoginPage } from '../../pages/LoginPage';
import { DashboardPage } from '../../pages/DashboardPage';

test.describe('Authentication Security Tests', {
  tag: '@smoke'
}, () => {

  test('Unauthenticated user cannot access Dashboard',
    async ({ page }) => {

      await page.goto('/web/index.php/dashboard/index', {
        waitUntil: 'domcontentloaded'
      });

      await expect(page).toHaveURL(/\/auth\/login/);
    });

  test('Cannot access Dashboard after logout',
    async ({ page }) => {

      const loginPage = new LoginPage(page);
      const dashboardPage = new DashboardPage(page);

      // Use custom environment variable names
      const username =
        process.env.ORANGEHRM_USERNAME ?? 'Admin';

      const password =
        process.env.ORANGEHRM_PASSWORD ?? 'admin123';

      // Step 1: Navigate to Login
      await loginPage.navigate();

      // Step 2: Login
      await loginPage.login(username, password);

      // Step 3: Verify Dashboard
      await dashboardPage.verifyDashboard();

      // Step 4: Logout
      await dashboardPage.logout();

      // Step 5: Try accessing Dashboard again
      await page.goto('/web/index.php/dashboard/index', {
        waitUntil: 'domcontentloaded'
      });

      // Step 6: Verify redirect to Login
      await expect(page).toHaveURL(/\/auth\/login/);

    });

});
