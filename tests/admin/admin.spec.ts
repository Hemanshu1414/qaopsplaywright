import { test } from '../../fixtures/pageFixtures';

import { AdminPage } from '../../pages/AdminPage';

import {
  USERNAME,
  PASSWORD
} from '../../utils/constants';

const nonexistentUsername = `no_such_admin_user_${Date.now()}`;

test.describe('Admin User Management Tests', {
  tag: '@smoke'
}, () => {

  test.beforeEach(
    async ({ page, loginPage, dashboardPage }) => {
      const adminPage = new AdminPage(page);

      await loginPage.navigate();
      await loginPage.login(USERNAME, PASSWORD);
      await dashboardPage.verifyDashboard();
      await adminPage.navigateToAdmin();
    }
  );

  test(
    'ADMIN-001 - Verify User Management page loads',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifyUserManagementPage();
    }
  );

  test(
    'ADMIN-002 - Verify User Management search filters',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifySearchFilters();
    }
  );

  test(
    'ADMIN-003 - Verify User Management table columns',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifyUserTableColumns();
    }
  );

  test(
    'ADMIN-004 - Search for an existing username',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.searchUserByUsername(USERNAME);
      await adminPage.verifySearchResultUsername(USERNAME);
    }
  );

  test(
    'ADMIN-005 - Search for a nonexistent username',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.searchUserByUsername(nonexistentUsername);
      await adminPage.verifyNoSearchResults();
    }
  );

  test(
    'ADMIN-006 - Reset User Management search filters',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.searchUserByUsername(USERNAME);
      await adminPage.verifySearchResultUsername(USERNAME);
      await adminPage.resetSearchFilters();
    }
  );

  test(
    'ADMIN-007 - Verify User Role dropdown options',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifyUserRoleOptions();
    }
  );

  test(
    'ADMIN-008 - Verify Status dropdown options',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifyStatusOptions();
    }
  );

  test(
    'ADMIN-009 - Verify Username column sorting',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.verifyUsernameColumnSorting();
    }
  );

  test(
    'ADMIN-010 - Verify Add User form fields',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.clickAddUser();
      await adminPage.verifyAddUserFormFields();
    }
  );

  test(
    'ADMIN-011 - Cancel Add User and return to User Management',
    async ({ page }) => {
      const adminPage = new AdminPage(page);

      await adminPage.clickAddUser();
      await adminPage.cancelAddUser();
      await adminPage.verifyUserManagementPage();
    }
  );

});
