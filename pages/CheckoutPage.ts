import { Page, Locator, expect } from '@playwright/test';

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continueButton: Locator;
  readonly finishButton: Locator;
  readonly cancelButton: Locator;
  readonly errorMessage: Locator;
  readonly orderConfirmationTitle: Locator;
  readonly summaryTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.cancelButton = page.locator('[data-test="cancel"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.orderConfirmationTitle = page.locator('.complete-header');
    this.summaryTotal = page.locator('.summary_total_label');
  }

  async expectStepOneLoaded() {
    await expect(this.page).toHaveURL('/checkout-step-one.html');
  }

  async expectStepTwoLoaded() {
    await expect(this.page).toHaveURL('/checkout-step-two.html');
  }

  async expectOrderComplete() {
    await expect(this.page).toHaveURL('/checkout-complete.html');
    await expect(this.orderConfirmationTitle).toHaveText('Thank you for your order!');
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async continue() {
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }

  async getSummaryTotal(): Promise<string> {
    return await this.summaryTotal.textContent() ?? '';
  }

  async expectErrorContaining(text: string) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(text);
  }
}
