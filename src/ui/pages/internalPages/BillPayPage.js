import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class BillPayPage extends InternalBasePage{
  #pageHeader;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Bill Payment Service'});
    this.verifyAccountField = this.page.locator('input[name="verifyAccount"]');
    this.amountField = this.page.locator('input[name="amount"]');
    this.sendPaymentButton = 
      this.page.getByRole('button', {name: 'Send Payment'});
    this.paymentCompleteText = this.page.getByRole(
      'heading', {name: 'Bill Payment Complete'});
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Bill Payment Service" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertPaymentCompleteTextIsVisible() {
    await this.step(`Assert "Bill Payment Complete" is visible`, async () => {
      await expect(this.paymentCompleteText).toBeVisible();
    });
  }

  customerInputField(locator) {
    const path = `input[name="payee\\.${locator}"]`;
    return this.page.locator(path)
  }

  customerAddressInputField(locator) {
    const path = `input[name="payee\\.address\\.${locator}"]`;
    return this.page.locator(path)
  }

   async fillCustomerField(locator, firstName) {
    await this.step(`fill ${locator} Field`, async () => {
      await this.customerInputField(locator).click();
      await this.customerInputField(locator).type(firstName, { delay: 50 });
    });
  }

  async fillCustomerAddressField(locator, firstName) {
    await this.step(`fill address ${locator} Field`, async () => {
      await this.customerAddressInputField(locator).click();
      await this.customerAddressInputField(locator).
        type(firstName, { delay: 50 });
    });
  }

  async fillVerifyAccountField(account) {
    await this.step(`fill verify Account Field`, async () => {
      await this.verifyAccountField.fill(account);
    });
  }

  async fillAmountField(amount) {
    await this.step(`fill amount Field`, async () => {
      await this.amountField.fill(amount);
    });
  }

  async clickSendPaymentButton() {
    await this.step(`Click send Payment Button`, async () => {
      await this.sendPaymentButton.click();
    });
  }
}
