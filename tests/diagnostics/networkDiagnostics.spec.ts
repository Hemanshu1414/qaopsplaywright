import { expect, test } from '../../fixtures/pageFixtures';

test('reports failed requests without URL query values', async ({ page }) => {
  const loggedErrors: string[] = [];
  const originalConsoleError = console.error;

  console.error = (...values: unknown[]) => {
    loggedErrors.push(values.map(String).join(' '));
  };

  try {
    await page.route(
      /https:\/\/example\.com\/network-diagnostic/,
      route => route.abort()
    );

    const requestFailure = page.waitForEvent(
      'requestfailed',
      request => request.url().includes('/network-diagnostic')
    );

    await page.goto('about:blank');
    await page.evaluate(() => {
      const image = document.createElement('img');
      image.src = 'https://example.com/network-diagnostic?token=secret';
      document.body.append(image);
    });

    await requestFailure;
  } finally {
    console.error = originalConsoleError;
  }

  expect(loggedErrors).toHaveLength(1);
  expect(loggedErrors[0]).toContain(
    '[REQUEST FAILED] https://example.com/network-diagnostic'
  );
  expect(loggedErrors[0]).not.toContain('token');
  expect(loggedErrors[0]).not.toContain('secret');
});
