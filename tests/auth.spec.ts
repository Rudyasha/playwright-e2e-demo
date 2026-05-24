import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';

const VALID_USER = 'standard_user';
const VALID_PASSWORD = 'secret_sauce';

test.describe('Authentication', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.goto();
  });

  test('should login successfully with valid credentials', async ({ page }) => {
    await loginPage.login(VALID_USER, VALID_PASSWORD);

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
  });

  test('should show error for invalid password', async () => {
    await loginPage.login(VALID_USER, 'wrong_password');
    await loginPage.expectErrorContaining('Username and password do not match');
  });

  test('should show error for empty username', async () => {
    await loginPage.login('', VALID_PASSWORD);
    await loginPage.expectErrorContaining('Username is required');
  });

  test('should show error for empty password', async () => {
    await loginPage.login(VALID_USER, '');
    await loginPage.expectErrorContaining('Password is required');
  });

  test('should show error for locked out user', async () => {
    await loginPage.login('locked_out_user', VALID_PASSWORD);
    await loginPage.expectErrorContaining('Sorry, this user has been locked out');
  });

  test('should logout successfully', async ({ page }) => {
    await loginPage.login(VALID_USER, VALID_PASSWORD);

    const inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
    await inventoryPage.logout();

    await expect(page).toHaveURL('/');
    await expect(loginPage.loginButton).toBeVisible();
  });
});
