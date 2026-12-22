import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;
  readonly emailFormatErrorMessage: Locator;
  readonly invalidCredentialsErrorMessage: Locator;
  readonly forgotPasswordLink: Locator;
  readonly registerLink: Locator;
  readonly googleSignInButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#email');
    this.passwordInput = page.getByLabel(/^Password/);
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.emailFormatErrorMessage = page.locator('#email-error');
    this.invalidCredentialsErrorMessage = page.locator('[data-test="login-error"]');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot your Password?' });
    this.registerLink = page.getByRole('link', { name: 'Register your account' });
    this.googleSignInButton = page.getByRole ('button', {name: 'Sign in with Google'})
  }

  async goto() {
    await this.page.goto('/auth/login');
  }

  async login(email: string, password: string): Promise<void> {
    //await this.fillInput(this.emailInput, email);
    //await this.fillInput(this.passwordInput, password);
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.clickElement(this.loginButton);
  }

  async getFormatErrorMessage(): Promise<void> {
    await this.waitForElement(this.emailFormatErrorMessage);
    await expect(this.emailFormatErrorMessage).toContainText('Email format is invalid');
  }

  async getErrorMessage(): Promise<void> {
    await this.waitForElement(this.invalidCredentialsErrorMessage);
    await expect(this.invalidCredentialsErrorMessage).toContainText('Invalid email or password');
  }

  async clickForgotPassword(): Promise<void> {
    await this.clickElement(this.forgotPasswordLink);
  }

  async clickRegister(): Promise<void> {
    await this.clickElement(this.registerLink);
  }

  async isLoginFormVisible(): Promise<void> {
    // await expect(this.emailInput).toBeVisible();
    // await expect(this.passwordInput).toBeVisible();
    // await expect(this.loginButton).toBeVisible();
    // await expect(this.forgotPasswordLink).toBeVisible();
    await expect(this.googleSignInButton).toBeVisible();  
  }
}
