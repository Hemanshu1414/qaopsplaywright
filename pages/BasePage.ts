
import { Page, Locator } from '@playwright/test';

export class BasePage {

  constructor(protected page: Page) {}

  // Reusable click method
  async click(locator: Locator) {
    await locator.click();
  }

  // Reusable fill method
  async fill(
    locator: Locator,
    value: string
  ) {
    await locator.fill(value);
  }

  // Get element text
  async getText(locator: Locator) {
    return await locator.textContent();
  }

  // Wait for specified seconds
  async waitForSeconds(seconds: number) {
    await this.page.waitForTimeout(seconds * 1000);
  }

}
