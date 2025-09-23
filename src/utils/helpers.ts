import { Page } from '@playwright/test';

export class TestHelpers {
  static async waitForNetworkIdle(page: Page, timeout: number = 30000): Promise<void> {
    await page.waitForLoadState('networkidle', { timeout });
  }

  static async waitForElementToBeVisible(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await page.waitForSelector(selector, { state: 'visible', timeout });
  }

  static async waitForElementToBeHidden(page: Page, selector: string, timeout: number = 5000): Promise<void> {
    await page.waitForSelector(selector, { state: 'hidden', timeout });
  }

  static async scrollToElement(page: Page, selector: string): Promise<void> {
    await page.locator(selector).scrollIntoViewIfNeeded();
  }

  static async getRandomString(length: number = 8): Promise<string> {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  static async getRandomEmail(): Promise<string> {
    const randomString = await this.getRandomString(8);
    return `test.${randomString}@example.com`;
  }

  static async takeFullPageScreenshot(page: Page, name: string): Promise<void> {
    await page.screenshot({ 
      path: `screenshots/${name}.png`, 
      fullPage: true 
    });
  }

  static async clearAndFillInput(page: Page, selector: string, text: string): Promise<void> {
    await page.locator(selector).clear();
    await page.locator(selector).fill(text);
  }

  static async selectDropdownOption(page: Page, selector: string, value: string): Promise<void> {
    await page.selectOption(selector, value);
  }

  static async waitForUrl(page: Page, urlPattern: string | RegExp, timeout: number = 10000): Promise<void> {
    await page.waitForURL(urlPattern, { timeout });
  }
}
