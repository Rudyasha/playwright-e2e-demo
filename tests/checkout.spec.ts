import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';

test.describe('Checkout Flow', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.addItemToCartByName('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    cartPage = new CartPage(page);
    await cartPage.expectLoaded();
    await cartPage.proceedToCheckout();

    checkoutPage = new CheckoutPage(page);
    await checkoutPage.expectStepOneLoaded();
  });

  test('should complete full checkout successfully', async () => {
    await checkoutPage.fillCustomerInfo('Jane', 'Doe', '10001');
    await checkoutPage.continue();

    await checkoutPage.expectStepTwoLoaded();

    const total = await checkoutPage.getSummaryTotal();
    expect(total).toMatch(/Total: \$\d+\.\d{2}/);

    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('should show error when first name is missing', async () => {
    await checkoutPage.fillCustomerInfo('', 'Doe', '10001');
    await checkoutPage.continue();
    await checkoutPage.expectErrorContaining('First Name is required');
  });

  test('should show error when last name is missing', async () => {
    await checkoutPage.fillCustomerInfo('Jane', '', '10001');
    await checkoutPage.continue();
    await checkoutPage.expectErrorContaining('Last Name is required');
  });

  test('should show error when postal code is missing', async () => {
    await checkoutPage.fillCustomerInfo('Jane', 'Doe', '');
    await checkoutPage.continue();
    await checkoutPage.expectErrorContaining('Postal Code is required');
  });

  test('should cancel checkout and return to cart', async ({ page }) => {
    await checkoutPage.cancelButton.click();
    await expect(page).toHaveURL('/cart.html');
  });

  test('should display correct item count on order summary', async () => {
    await checkoutPage.fillCustomerInfo('Jane', 'Doe', '10001');
    await checkoutPage.continue();
    await checkoutPage.expectStepTwoLoaded();

    const summaryItems = checkoutPage.page.locator('.cart_item');
    await expect(summaryItems).toHaveCount(2);
  });
});
