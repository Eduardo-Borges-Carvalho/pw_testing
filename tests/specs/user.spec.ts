import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData } from '../fixtures/test-data';

test.describe('User Test Suite',{ tag: '@parallel' }, () => {
  test.describe.configure({ mode: 'parallel' });
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
  });

  test('should load home page successfully', async ({ page }) => {
    await homePage.goto();
    await homePage.mainFeaturesMainPage();
  });

  test('should open the login page', async ({ page }) => {
    await homePage.goto();
    await homePage.mainFeaturesMainPage();
    await homePage.goToSignInPage();
    await loginPage.isLoginFormVisible();
  });

  test('should show error message when invalid email formats is entered', async ({ page }) => {
    await loginPage.goto();
    await loginPage.isLoginFormVisible();
    await loginPage.login(testData.users.invalidEmail.email, testData.users.invalidEmail.password);
    await loginPage.getFormatErrorMessage();
  });

  test('should show error message when invalid credentials are entered', async ({ page }) => {
    await homePage.goto();
    await homePage.goToSignInPage();
    await loginPage.isLoginFormVisible();
    await loginPage.login(testData.users.invalidUser.email, testData.users.invalidUser.password);
    await loginPage.getErrorMessage();
  });
});
