import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test.describe('Shopping Cart', () => {
  let inventoryPage: InventoryPage;
  let cartPage: CartPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login('standard_user', 'secret_sauce');

    inventoryPage = new InventoryPage(page);
    await inventoryPage.expectLoaded();

    cartPage = new CartPage(page);
  });

  test('should be empty on first login', async () => {
    await inventoryPage.goToCart();
    await cartPage.expectLoaded();
    await cartPage.expectCartIsEmpty();
  });

  test('should show added items in cart', async () => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.addItemToCartByName('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    await cartPage.expectLoaded();
    expect(await cartPage.getItemCount()).toBe(2);

    const names = await cartPage.getItemNames();
    expect(names).toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
  });

  test('should remove item from cart', async () => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.addItemToCartByName('Sauce Labs Bike Light');
    await inventoryPage.goToCart();

    await cartPage.removeItem('Sauce Labs Backpack');

    expect(await cartPage.getItemCount()).toBe(1);
    const names = await cartPage.getItemNames();
    expect(names).not.toContain('Sauce Labs Backpack');
    expect(names).toContain('Sauce Labs Bike Light');
  });

  test('should clear cart badge after removing all items', async () => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    await inventoryPage.goToCart();

    await cartPage.removeItem('Sauce Labs Backpack');
    await cartPage.expectCartIsEmpty();
  });

  test('should navigate back to inventory via continue shopping', async () => {
    await inventoryPage.goToCart();
    await cartPage.continueShopping();
    await inventoryPage.expectLoaded();
  });
});
