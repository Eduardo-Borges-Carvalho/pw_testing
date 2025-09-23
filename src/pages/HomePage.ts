import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly header: Locator;
  readonly navigationMenu: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly productGrid: Locator;
  readonly footer: Locator;
  firstSubtitle: Locator;
  rentersLink: Locator;
  ownersOperatorsLink: Locator;
  signInLink: Locator;


  constructor(page: Page) {
    super(page);
    this.header = page.locator('#navigation').getByRole('img').first();
    this.navigationMenu = page.locator('nav');
    this.searchInput = page.locator('input[type="search"]');
    this.searchButton = page.locator('button[type="submit"]');
    this.productGrid = page.locator('.product-grid');
    this.footer = page.locator('footer');
    this.firstSubtitle = page.locator('h1');
    this.rentersLink = page.getByLabel('Main navigation').getByRole('link');
    this.ownersOperatorsLink = page.getByLabel('Main navigation').getByRole('button');
    this.signInLink = page.locator('#navigation').getByRole('link', { name: 'Sign In' });
  }

  async mainFeaturesMainPage(): Promise<void> {
    await expect(this.header).toBeVisible();
    await expect(this.firstSubtitle).toContainText('A second chance to secure your dream home');
    await expect(this.rentersLink).toContainText('Renters');
    await expect(this.ownersOperatorsLink).toContainText('Owners & Operators');
  }

  async goToSignInPage(): Promise<void> {
    await this.clickElement(this.signInLink);
  }

  async searchForProduct(searchTerm: string): Promise<void> {
    await this.fillInput(this.searchInput, searchTerm);
    await this.clickElement(this.searchButton);
  }

  async getProductCount(): Promise<number> {
    const products = this.page.locator('.product-item');
    return await products.count();
  }

  async clickProductByIndex(index: number): Promise<void> {
    const product = this.page.locator('.product-item').nth(index);
    await this.clickElement(product);
  }

  async isNavigationMenuVisible(): Promise<boolean> {
    return await this.isElementVisible(this.navigationMenu);
  }
}
