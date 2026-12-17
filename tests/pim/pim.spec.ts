import { test } from '../../fixtures/pageFixtures';

import { PIMPage } from '../../pages/PIMPage';

import {
  USERNAME,
  PASSWORD
} from '../../utils/constants';

import {
  employeeData
} from '../../test-data/employeeData';

test('TC_PIM_01 - Add Employee @regression',
  async ({ page, loginPage, dashboardPage }) => {

    const pimPage = new PIMPage(page);

    await loginPage.navigate();

    await loginPage.login(
      USERNAME,
      PASSWORD
    );

    await dashboardPage.verifyDashboard();

    await pimPage.navigateToPIM();

    await pimPage.navigateToAddEmployee();

    await pimPage.addEmployee(
      employeeData.firstName,
      employeeData.lastName
    );

    // Add a saved-employee assertion after
    // confirming the resulting page's locators.

  });