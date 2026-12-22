import { test } from '../../fixtures/pageFixtures';

import { LoginPage } from '../../pages/LoginPage';

import { invalidLoginData } from '../../test-data/invalidLoginData';

test.describe('OrangeHRM Invalid Login Tests', {
  tag: '@smoke'
}, () => {

  for (const data of invalidLoginData) {

    test(
      `${data.testCaseId} - ${data.description} @regression`,
      async ({ page }) => {

        const loginPage = new LoginPage(page);

        // Step 1: Open login page
        await loginPage.navigate();

        // Step 2: Enter login credentials
        await loginPage.login(
          data.username,
          data.password
        );

        // Step 3: Validate expected error
        if (data.expectedError === 'Invalid credentials') {

          await loginPage.verifyInvalidCredentials();

        } else {

          await loginPage.verifyRequiredFields(
            data.requiredCount
          );

        }

      }
    );

  }

});