import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { LoginPage } from '../../src/pages/LoginPage';
import { RegisterPage } from '../../src/pages/RegisterPage';
import { AccountPage} from '../../src/pages/AccountPage';
import { testData } from '../fixtures/test-data';
import { randomUUID } from 'node:crypto';
import { ProfilePage } from '@/pages/ProfilePage';

test.describe('User parallel Test Suite',{ tag: '@parallel' }, () => {
  test.describe.configure({ mode: 'parallel' });
  let homePage: HomePage;
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let email = `playwright-${randomUUID()}@example.com`;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
  });

  test('should load home page successfully', async ({ page }) => {
    await homePage.goto();
    await homePage.mainFeaturesMainPage();
  });

  test('should open the login page', async ({ page }) => {
    await homePage.goto();
    await homePage.mainFeaturesMainPage();
    await homePage.goToSignInPage();
    await expect(loginPage.page).toHaveURL('/auth/login');
  });

  test('should show error message when invalid email formats is entered', async ({ page }) => {
    await loginPage.goto();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.login(testData.users.invalidEmail.email, testData.users.invalidEmail.password);
    await loginPage.getFormatErrorMessage();
  });

  test('should show error message when invalid credentials are entered', async ({ page }) => {
    await homePage.goto();
    await homePage.goToSignInPage();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.login(testData.users.invalidUser.email, testData.users.invalidUser.password);
    await loginPage.getErrorMessage();
  });

  test('should create a new user', { tag: '@live-site' }, async ({ page }) => {
    await homePage.goto();
    await homePage.goToSignInPage();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.clickRegister();
    await registerPage.fillRegistrationForm(testData.users.completeUser,email);
    await registerPage.submitRegistration();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.login(email, testData.users.completeUser.password);
    await expect(loginPage.page).toHaveURL('/account');
  });
});

test.describe('User serial Test Suite',{ tag: '@serial' }, () => {
  test.describe.configure({ mode: 'serial' });
  let loginPage: LoginPage;
  let registerPage: RegisterPage;
  let accountPage: AccountPage;
  let profilePage: ProfilePage;
  let email = `playwright-${randomUUID()}@example.com`;
  let emailUpdate = `playwright-${randomUUID()}@example.com`;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    registerPage = new RegisterPage(page);
    accountPage = new AccountPage(page);
    profilePage = new ProfilePage(page);
  });

  test('should log off', { tag: '@live-site' }, async ({page}) => {
    await loginPage.goto();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.clickRegister();
    await registerPage.fillRegistrationForm(testData.users.completeUser,email);
    await registerPage.submitRegistration();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.login(email, testData.users.completeUser.password);
    await expect(loginPage.page).toHaveURL('/account');
    await accountPage.signOff();
    await expect(loginPage.page).toHaveURL('/auth/login');
  });
  test('should update the profile', { tag: '@live-site' }, async ({page}) => {
    await loginPage.goto();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.clickRegister();
    await registerPage.fillRegistrationForm(testData.users.completeUser,email);
    await registerPage.submitRegistration();
    await expect(loginPage.page).toHaveURL('/auth/login');
    await loginPage.login(email, testData.users.completeUser.password);
    await expect(loginPage.page).toHaveURL('/account');
    await profilePage.goto();
    await profilePage.updateUserProfile(testData.users.updateUser,emailUpdate);
    await profilePage.submitRegistration();
    //await expect(loginPage.page).toHaveURL('/auth/login');
  });
});
