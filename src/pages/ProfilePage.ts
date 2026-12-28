import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { testData } from '../../tests/fixtures/test-data';
import type { UserFixture } from '../../tests/fixtures/test-data';

export class ProfilePage extends BasePage {
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly countrySelector: Locator;
  readonly postalCodeInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly updateProfileButton: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;
  readonly updateSuccessfullyMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.countrySelector = page.locator('[data-test="country"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.phoneInput = page.locator('[data-test="phone"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.updateProfileButton = page.locator('[data-test="update-profile-submit"]');
    this.streetInput = page.getByRole('textbox', {name: 'Street'});
    this.cityInput = page.getByRole('textbox', {name: 'City'});
    this.stateInput = page.getByRole('textbox', {name: 'State'});
    this.updateSuccessfullyMessage = page.locator('[class*="alert alert-success"]');
  }

  async goto() {
    await this.page.goto('/account/profile');
  }

  async updateUserProfile(userData: UserFixture): Promise<void> {
    await expect(this.firstNameInput).toHaveValue(testData.users.completeUser.first_name);
    await this.fillInput(this.firstNameInput, userData.first_name);
    await this.fillInput(this.lastNameInput, userData.last_name);
    await this.fillInput(this.streetInput, userData.address.street);
    await this.fillInput(this.cityInput, userData.address.city);
    await this.fillInput(this.stateInput, userData.address.state);
    await this.fillInput(this.phoneInput, userData.phone);
    //await this.fillInput(this.emailInput, email);
  }

  async submitRegistration() {
    await this.updateProfileButton.click();
    await expect(this.updateSuccessfullyMessage).toHaveText('Your profile is successfully updated!')
  }
}

