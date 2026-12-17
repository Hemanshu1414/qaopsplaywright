import { test, expect } from '@playwright/test';

test('ESS user cannot access Admin page',
  async ({ page }) => {

    // Authenticate using a prepared ESS user.

    await page.goto(
      '/web/index.php/admin/viewSystemUsers',
      {
        waitUntil: 'domcontentloaded'
      }
    );

    // Assert the documented access-denied behavior.
    // Do not assume every denied URL redirects to Dashboard.

  });