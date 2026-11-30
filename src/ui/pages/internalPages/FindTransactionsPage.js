import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class FindTransactionsPage extends InternalBasePage{
  #pageHeader;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Find Transactions'});
    this.resultText = this.page.getByRole(
      'heading', {name: 'Transaction Results'});
    this.transactionTable = this.page.locator('#transactionTable');

    this.amountField = this.page.locator('input[id="amount"]');
    this.transactionIdField = this.page.locator('input[id="transactionId"]');
    this.transactionDateField = 
      this.page.locator('input[id="transactionDate"]');
    this.fromDateField = this.page.locator('input[id="fromDate"]');
    this.toDateField = this.page.locator('input[id="toDate"]');
  
    this.findByAmountButton = this.page.locator('button[id="findByAmount"]');
    this.findByIdButton = this.page.locator('button[id="findById"]');
    this.findByDateButton = this.page.locator('button[id="findByDate"]');
    this.findByDateRangeButton = 
      this.page.locator('button[id="findByDateRange"]');

    this.amountError = this.page.locator('#amountError');
    this.transactionIdError = this.page.locator('#transactionIdError');
    this.transactionDateError = this.page.locator('#transactionDateError');
    this.dateRangeError = this.page.locator('#dateRangeError');
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Find Transactions" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertTransactionTesultTextIsVisible() {
    await this.step(`Assert "Transaction Results" is visible`, async () => {
      await expect(this.resultText).toBeVisible();
    });
  }

  async assertTransactionTableIsVisible() {
    await this.step(`Assert transaction Table is visible`, async () => {
      await expect(this.transactionTable).toBeVisible();
    });
  }

  async assertAmountErrorIsVisible(errorText) {
    await this.step(`Assert amount error is visible`, async () => {
      await expect(this.amountError).toHaveText(errorText);
    });
  }

  async assertTransactionIdErrorIsVisible(errorText) {
    await this.step(`Assert transaction Id Error is visible`, async () => {
      await expect(this.transactionIdError).toHaveText(errorText);
    });
  }
  
  async assertTransactionDateErrorIsVisible(errorText) {
    await this.step(`Assert transaction Date Error is visible`, async () => {
      await expect(this.transactionDateError).toHaveText(errorText);
    });
  }

  async assertDateRangeErrorIsVisible(errorText) {
    await this.step(`Assert date Range Error is visible`, async () => {
      await expect(this.dateRangeError).toHaveText(errorText);
    });
  }

  async fillAmountField(amount) {
    await this.step(`Fill amount Field`, async () => {
      await this.amountField.fill(amount);
    });
  }

  async fillTransactionIdField(id) {
    await this.step(`Fill transaction Id Field`, async () => {
      await this.transactionIdField.fill(id);
    });
  }

  async fillTransactionDateField(date) {
    await this.step(`Fill transaction Date Field`, async () => {
      await this.transactionDateField.fill(date);
    });
  }

  async fillFromDateField(date) {
    await this.step(`Fill from Date Field`, async () => {
      await this.fromDateField.fill(date);
    });
  }

  async fillToDateField(date) {
    await this.step(`Fill to Date Field`, async () => {
      await this.toDateField.fill(date);
    });
  }

  async clickFindByAmountButton() {
    await this.step(`Click Find By Amount Button`, async () => {
      await this.findByAmountButton.click();
    });
  }

  async clickFindByIdButton() {
    await this.step(`Click find By Id Button`, async () => {
      await this.findByIdButton.click();
    });
  }

  async clickFindByDateButton() {
    await this.step(`Click find By Date Button`, async () => {
      await this.findByDateButton.click();
    });
  }

  async clickFindByDateRangeButton() {
    await this.step(`Click find By Date Range Button`, async () => {
      await this.findByDateRangeButton.click();
    });
  }
}
