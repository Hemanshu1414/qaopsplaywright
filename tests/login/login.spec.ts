import { test }
from '@playwright/test';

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
 async ({ page }) => {

    const login =
      new LoginPage(page);

    const dashboard =
      new DashboardPage(page);

    await login.navigate();

    await login.login(
       USERNAME,
       PASSWORD
    );

    await dashboard
      .verifyDashboard();
 });