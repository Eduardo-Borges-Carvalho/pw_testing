import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class AccountPage extends BasePage {
  readonly favoritesButton: Locator;
  readonly profileButton: Locator;
  readonly invoicesButton: Locator;
  readonly messagesButton: Locator;
  readonly menuButton: Locator;
  readonly signOutButton: Locator;

  constructor(page: Page) {
    super(page);
    this.favoritesButton = page.getByRole('link', { name: 'Favorites' });
    this.profileButton = page.getByRole('link', { name: 'Profile' });
    this.invoicesButton = page.getByRole('link', { name: 'Invoices' });
    this.messagesButton = page.getByRole('link', { name: 'Messages' });
    this.menuButton = page.locator('#menu');
    this.signOutButton = page.getByText('Sign out');
  }

  async signOff(): Promise<void>{
    await this.menuButton.click();
    await this.signOutButton.click();
  }
}