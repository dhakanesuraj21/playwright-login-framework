
const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');

const credentials = require('../test-data/credentials');

test.describe('Login Functionality Tests', () => {

  let loginPage;

  test.beforeEach(async ({ page }) => {

    loginPage = new LoginPage(page);

    await loginPage.openLoginPage();

  });

  test('TC01 - Verify login with valid credentials', async ({ page }) => {

    await loginPage.login(
      credentials.validUser.username,
      credentials.validUser.password
    );

    await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator('.inventory_list')).toBeVisible();

  });

  test('TC02 - Verify login with invalid credentials', async ({ page }) => {

    await loginPage.login(
      credentials.invalidUser.username,
      credentials.invalidUser.password
    );

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage)
      .toContainText('Username and password do not match');

  });

  test('TC03 - Verify login with empty credentials', async ({ page }) => {

    await loginPage.login(
      credentials.emptyUser.username,
      credentials.emptyUser.password
    );

    await expect(loginPage.errorMessage).toBeVisible();

    await expect(loginPage.errorMessage)
      .toContainText('Username is required');

  });

  test('TC04 - Verify login page elements', async ({ page }) => {

    await expect(loginPage.usernameInput).toBeVisible();

    await expect(loginPage.passwordInput).toBeVisible();

    await expect(loginPage.loginButton).toBeVisible();

  });

});
