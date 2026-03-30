// pages/CheckoutPage.js
class CheckoutPage {
  constructor(page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput = page.locator('[data-test="lastName"]');
    this.postalCodeInput = page.locator('[data-test="postalCode"]');
    this.continueButton = page.locator('[data-test="continue"]');
    this.finishButton = page.locator('[data-test="finish"]');
    this.errorMessage = page.locator('[data-test="error"]');
    this.summaryTitle = page.locator('.title');
    this.completeHeader = page.locator('.complete-header');
    this.itemTotal = page.locator('.summary_subtotal_label');
    this.taxAmount = page.locator('.summary_tax_label');
    this.totalAmount = page.locator('.summary_total_label');
  }

  async fillShippingInfo(firstName, lastName, postalCode) {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  async clickFinish() {
    await this.finishButton.click();
  }

  async getErrorMessage() {
    return await this.errorMessage.textContent();
  }

  async isOnCheckoutStepTwo() {
    const title = await this.summaryTitle.textContent();
    return title.includes('Checkout: Overview');
  }

  async isOrderComplete() {
    return await this.completeHeader.isVisible();
  }

  async getCompleteMessage() {
    return await this.completeHeader.textContent();
  }

  async getTotalAmount() {
    const text = await this.totalAmount.textContent();
    return text;
  }
}

module.exports = { CheckoutPage };
