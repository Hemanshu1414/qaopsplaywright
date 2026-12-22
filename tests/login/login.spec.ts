import { test } from '../../fixtures/pageFixtures';

import { LoginPage }
from '../../pages/LoginPage';

import { DashboardPage }
from '../../pages/DashboardPage';

import {
 USERNAME,
 PASSWORD
}
from '../../utils/constants';

test(
 'Valid Login',
 { tag: '@smoke' },
 async ({ page }) => {

    const login =
      new LoginPage(page);

    const dashboard =
      new DashboardPage(page);

    await login.navigate();

    await login.verifyLoginFormVisible();

    await login.loginAndVerifySuccess(
       USERNAME,
       PASSWORD
    );

    await dashboard
      .verifyDashboard();
 });