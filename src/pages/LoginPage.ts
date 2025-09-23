import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly errorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.getByRole('textbox', { name: 'Email address' });
    this.passwordInput =  page.getByRole('textbox', { name: 'Password' });
    this.loginButton = page.getByRole('button', { name: 'Sign In' });
    this.errorMessage = page.locator('#error-element-password');
    this.forgotPasswordLink = page.locator('a[href*="forgot-password"]');
    this.registerLink = page.locator('a[href*="register"]');
  }

  async login(email: string, password: string): Promise<void> {
    await this.fillInput(this.emailInput, email);
    await this.fillInput(this.passwordInput, password);
    await this.clickElement(this.loginButton);
  }

  async getErrorMessage(): Promise<void> {
    await this.waitForElement(this.errorMessage);
    await expect(this.errorMessage).toContainText('Wrong email or password');
    await expect(this.page.getByRole('textbox', { name: 'Password' })).toHaveAttribute('aria-invalid', 'true');
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink);
  }

  async clickRegister(): Promise<void> {
    await this.clickElement(this.registerLink);
  }

  async isLoginFormVisible(): Promise<boolean> {
    return await this.isElementVisible(this.emailInput) && 
           await this.isElementVisible(this.passwordInput) && 
           await this.isElementVisible(this.loginButton);
  }
}
