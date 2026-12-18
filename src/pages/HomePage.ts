import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  readonly header: Locator;
  readonly navigationMenu: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly cleanSearchButton: Locator;
  readonly productGrid: Locator;
  readonly footer: Locator;
  notificationBar: Locator;
  signInLink: Locator;


  constructor(page: Page) {
    super(page);
    this.header = page.locator('#Layer_1');
    this.navigationMenu = page.locator('navbar-toggler');
    this.searchInput = page.locator('#search-query');
    this.searchButton = page.getByRole('button', { name: 'Search' });
    this.cleanSearchButton = page.getByTestId('search-reset');
    this.productGrid = page.locator('.product-grid');
    this.footer = page.locator('footer');
    this.notificationBar = page.getByText('Practice Black Box Testing & Bug Hunting');
    this.signInLink = page.getByRole('link', { name: 'Sign In' });
  }

  async goto() {
    await this.page.goto('/');
  }

  async mainFeaturesMainPage(): Promise<void> {
    await expect(this.header).toBeVisible();
    await expect(this.notificationBar).toBeVisible();
  }

  async goToSignInPage(): Promise<void> {
    //await this.clickElement(this.navigationMenu);
    //await this.signInLink.toBeEnabled();
    await this.signInLink.click();
  }

  async searchForProduct(searchTerm: string): Promise<void> {
    await this.fillInput(this.searchInput, searchTerm);
    await this.clickElement(this.searchButton);
  }

  // async getProductCount(): Promise<number> {
  //   const products = this.page.locator('.product-item');
  //   return await products.count();
  // }

  // async clickProductByIndex(index: number): Promise<void> {
  //   const product = this.page.locator('.product-item').nth(index);
  //   await this.clickElement(product);
  // }

  async isNavigationMenuVisible(): Promise<boolean> {
    return await this.isElementVisible(this.navigationMenu);
  }
}
