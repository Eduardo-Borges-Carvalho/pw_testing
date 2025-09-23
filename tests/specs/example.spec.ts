import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';
import { LoginPage } from '../../src/pages/LoginPage';
import { testData } from '../fixtures/test-data';

test.describe('Example Test Suite', () => {
  let homePage: HomePage;
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    loginPage = new LoginPage(page);
  });

  test('should load home page successfully', async ({ page }) => {
    await homePage.navigateTo(testData.urls.homePage);
    await homePage.mainFeaturesMainPage();
    await expect(homePage.header).toBeTruthy();
  });

  test('should open the login page', async ({ page }) => {
    await homePage.navigateTo(testData.urls.homePage);
    await homePage.goToSignInPage();
    await loginPage.isLoginFormVisible();
  });

  test('should show error message when invalid credentials are entered', async ({ page }) => {
    await homePage.navigateTo(testData.urls.homePage);
    await homePage.goToSignInPage();
    await loginPage.isLoginFormVisible();
    await loginPage.login(testData.users.invalidUser.email, testData.users.invalidUser.password);
    await loginPage.getErrorMessage();
  });
});
