import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

const FIELD_NAMES = {
  name: 'payee.name',
  street: 'payee.address.street',
  city: 'payee.address.city',
  state: 'payee.address.state',
  zipCode: 'payee.address.zipCode',
  phoneNumber: 'payee.phoneNumber',
  accountNumber: 'payee.accountNumber',
  verifyAccount: 'verifyAccount',
  amount: 'amount',
};

const ERROR_IDS = {
  name: 'validationModel-name',
  street: 'validationModel-address',
  city: 'validationModel-city',
  state: 'validationModel-state',
  zipCode: 'validationModel-zipCode',
  phoneNumber: 'validationModel-phoneNumber',
  accountEmpty: 'validationModel-account-empty',
  accountInvalid: 'validationModel-account-invalid',
  verifyAccountEmpty: 'validationModel-verifyAccount-empty',
  verifyAccountInvalid: 'validationModel-verifyAccount-invalid',
  accountsMismatch: 'validationModel-verifyAccount-mismatch',
  amountEmpty: 'validationModel-amount-empty',
  amountInvalid: 'validationModel-amount-invalid',
};

export class BillPayPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.fromAccountSelect = this.rightPanel.locator(
      'select[name="fromAccountId"]',
    );
    this.sendPaymentButton = this.rightPanel.getByRole('button', {
      name: 'Send Payment',
    });
    this.result = page.locator('#billpayResult');
    this.payeeNameResult = this.result.locator('#payeeName');
    this.amountResult = this.result.locator('#amount');
  }

  field(fieldName) {
    return this.rightPanel.locator(`[name="${FIELD_NAMES[fieldName]}"]`);
  }

  fieldError(errorName) {
    return this.page.locator(`#${ERROR_IDS[errorName]}`);
  }

  async open() {
    await this.step(`Open 'Bill Pay' page`, async () => {
      await this.page.goto('billpay.htm');
    });
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.field(fieldName).fill(value);
    });
  }

  async selectFromAccount(accountId) {
    await this.step(`Select the '${accountId}' from account`, async () => {
      await this.fromAccountSelect.selectOption(accountId);
    });
  }

  async clickSendPaymentButton() {
    await this.step(`Click the 'Send Payment' button`, async () => {
      await this.sendPaymentButton.click();
    });
  }

  // `payee` can contain only some fields, the others stay empty
  async submitBillPayForm(payee, fromAccountId) {
    await this.step(`Submit the 'Bill Pay' form`, async () => {
      for (const fieldName of Object.keys(FIELD_NAMES)) {
        await this.fillField(fieldName, payee[fieldName] ?? '');
      }

      await this.selectFromAccount(fromAccountId);
      await this.clickSendPaymentButton();
    });
  }

  async assertPaymentCompleteIsVisible(title, payeeName, amount) {
    await this.step(`Assert the '${title}' message is shown`, async () => {
      await expect(this.result.getByRole('heading')).toHaveText(title);
      await expect(this.payeeNameResult).toHaveText(payeeName);
      await expect(this.amountResult).toHaveText(amount);
    });
  }

  async assertFieldErrorIsVisible(errorName, message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.fieldError(errorName)).toBeVisible();
      await expect(this.fieldError(errorName)).toHaveText(message);
      await expect(this.result).toBeHidden();
    });
  }
}
