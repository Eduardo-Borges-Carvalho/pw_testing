import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import type { UserFixture } from '../../tests/fixtures/test-data';

export class RegisterPage extends BasePage {
  readonly formContainer: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly dobInput: Locator;
  readonly countrySelector: Locator;
  readonly postalCodeInput: Locator;
  readonly houseNumberInput: Locator;
  readonly phoneInput: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly registerButton: Locator;
  readonly streetInput: Locator;
  readonly cityInput: Locator;
  readonly stateInput: Locator;

  constructor(page: Page) {
    super(page);
    this.formContainer = page.locator('div[class="container auth-container"]');
    this.firstNameInput = page.locator('[data-test="first-name"]');
    this.lastNameInput = page.locator('[data-test="last-name"]');
    this.dobInput = page.locator('[data-test="dob"]');
    this.countrySelector = page.locator('[data-test="country"]');
    this.postalCodeInput = page.locator('[data-test="postal_code"]');
    this.houseNumberInput = page.locator('[data-test="house_number"]');
    this.phoneInput = page.locator('[data-test="phone"]');
    this.emailInput = page.locator('[data-test="email"]');
    this.passwordInput = page.locator('[data-test="password"]');
    this.registerButton = page.locator('[data-test="register-submit"]');
    this.streetInput = page.getByRole('textbox', {name: 'Street'})
    this.cityInput = page.getByRole('textbox', {name: 'City'});
    this.stateInput = page.getByRole('textbox', {name: 'State'});
  }

  async goto() {
    await this.page.goto('/auth/register');
  }

  async fillRegistrationForm(userData: UserFixture): Promise<void> {
    await this.fillInput(this.firstNameInput, userData.first_name);
    await this.fillInput(this.lastNameInput, userData.last_name);
    await this.fillInput(this.dobInput, userData.dob);
    await this.countrySelector.selectOption(userData.address.country);
    await this.fillInput(this.postalCodeInput, userData.address.postal_code);
    await this.fillInput(this.houseNumberInput, '222');
    await this.phoneInput.click();
    await this.fillInput(this.streetInput, userData.address.street);
    await this.fillInput(this.cityInput, userData.address.city);
    await this.fillInput(this.stateInput, userData.address.state);
    await this.fillInput(this.phoneInput, userData.phone);
    await this.fillInput(this.emailInput, userData.email);
    await this.fillInput(this.passwordInput, userData.password);
  }

  async submitRegistration() {
    await expect(this.registerButton).toBeEnabled();
    await this.registerButton.click();
  }
}

