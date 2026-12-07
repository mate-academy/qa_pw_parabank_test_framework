import { expect, testStep } from '../../common/helpers/pwHelpers';
import { BILL_PAY_FIELD_IDS } from '../constants/billPayField';
import { BILL_PAY_ERROR_IDS } from '../constants/billPayErrors';

export class BillPayPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.sendPaymentButton = page.getByRole('button', { name: 'Send Payment' });
    this.titleBillPaymentService = page.getByRole('heading', 
      { name: 'Bill Payment Service' });
    this.titleBillPaymentComplete = page.getByRole('heading', 
      { name: 'Bill Payment Complete' });
    this.fromAccountSelect = page.getByRole('combobox');
    this.resultPayeeName = page.locator('#payeeName');
    this.resultAmount = page.locator('#amount');
    this.resultFromAccount = page.locator('#fromAccountId');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Bill pay' page`, async () => {
      await this.page.goto('billpay.htm');
    });
  }

  async clickSendPaymentButton() {
    await this.step('Click the "Send Payment" button', async () => {
      await this.sendPaymentButton.click();
    });
  }

  billPayFieldLocator(fieldName) {
    const name = BILL_PAY_FIELD_IDS[fieldName];
  
    if (!name) {
      throw new Error(`Unknown bill pay field: '${fieldName}'`);
    }
  
    return this.page.locator(`[name="${name}"]`);
  }
  
  async fillField(fieldName, value) {
      await this.step(`Fill the '${fieldName}' field`, async () => {
        await this.billPayFieldLocator(fieldName).fill(String(value));
    });
  }

  async fillBillPayForm(payee) {
    await this.step('Fill the bill pay form', async () => {
      for (const fieldName of Object.keys(BILL_PAY_FIELD_IDS)) {
        await this.billPayFieldLocator(fieldName).fill(payee[fieldName]);
      }
    });
  }

  billPayFieldErrorLocator(fieldName) {
    const id = BILL_PAY_ERROR_IDS[fieldName];

    if (!id) {
      throw new Error(`Unknown pay bill field: '${fieldName}'`);
    }

    return this.page.locator(`[id="${id}"]`);
  }

  async assertTitleIsVisible() {
    await this.step('Title "Bill Payment Service" is visible', async () => {
      await expect(this.titleBillPaymentService).toBeVisible();
    });
  }

  async assertBillPayComplete() {
    await this.step('Title "Bill Payment Complete" is visible', async () => {
      await expect(this.titleBillPaymentComplete).toBeVisible();
    });
  }

  async assertFieldErrorMessage(fieldName, message) {
    await this.step(
      `Assert the '${fieldName}' field shows the '${message}' error`,
      async () => {
        await expect(this.billPayFieldErrorLocator(fieldName))
        .toHaveText(message);
      });
  }

  async selectFromAccount(accountNumber) {
    await this.step(`Select the '${accountNumber}' account to pay from`, 
      async () => {
      await this.fromAccountSelect
      .selectOption({ label: String(accountNumber) });
    });
  }

  async assertBillPayDetails(payeeName, amount, fromAccount) {
    await this.step(`Assert the bill payment to '${payeeName}' is confirmed`, 
      async () => {
      await expect(this.resultPayeeName).toHaveText(payeeName);
      await expect(this.resultAmount).toContainText(String(amount));
      await expect(this.resultFromAccount).toHaveText(String(fromAccount));
    });
  }
}
