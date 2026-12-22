import { test as base } from '@playwright/test';

import { LoginPage } from '../pages/LoginPage';

import { DashboardPage } from '../pages/DashboardPage';

type Pages = {

  loginPage: LoginPage;

  dashboardPage: DashboardPage;

};

export const test = base.extend<Pages>({

  page: async ({ page }, use) => {

    page.on('requestfailed', request => {
      const requestUrl = new URL(request.url());
      requestUrl.username = '';
      requestUrl.password = '';
      requestUrl.search = '';
      requestUrl.hash = '';

      console.error(
        `[REQUEST FAILED] ${requestUrl.toString()} ` +
        `${request.failure()?.errorText ?? 'Unknown error'}`
      );
    });

    await use(page);

  },

  loginPage: async ({ page }, use) => {

    await use(new LoginPage(page));

  },

  dashboardPage: async ({ page }, use) => {

    await use(new DashboardPage(page));

  }

});

export { expect } from '@playwright/test';