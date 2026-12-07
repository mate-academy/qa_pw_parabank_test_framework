import { expect, testStep } from '../../common/helpers/pwHelpers';

export class FindTranscationsPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.findTransactionById = page.getByRole('button', 
      { name: 'Find Transactions' }).first();
    this.findTransactionByDate = page.locator('#findByDate');
    this.findTransactionByDateRange = page.locator('#findByDateRange');
    this.findTransactionByAmount = page.locator('#findByAmount');
    this.fromAccountSelect = page.locator('#accountId');
    this.titleFindTransaction = page.getByRole('heading', 
      { name: 'Find Transactions' });
    this.fieldTransactionById = page.locator('#transactionId');
    this.fieldTransactionByDate = page.locator('#transactionDate');
    this.fieldTransactionFromDate = page.locator('#fromDate');
    this.fieldTransactionToDate = page.locator('#toDate');
    this.fieldTransactionByAmount = page.locator('#amount');
    this.titleTransactionResult = page.getByRole('heading', 
      { name: 'Transaction Results' });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Find Transactions' page`, async () => {
      await this.page.goto('findtrans.htm');
    });
  } 

  async clickFindTransactionByIdButton() {
    await this.step('Click the button "Find transaction" by id', async () => {
      await this.findTransactionById.click();
    });
  }

  async fillFindTransactionByIdField(value) {
    await this.step('Fill the Find transaction by id field', async () => {
      await this.fieldTransactionById.fill(value);
    });
  }

  async clickFindTransactionByDateButton() {
    await this.step('Click the button "Find transaction" by date', async () => {
      await this.findTransactionByDate.click();
    });
  }

  async fillFindTransactionByDateField(value) {
    await this.step('Fill the Find transaction by date field', async () => {
      await this.fieldTransactionByDate.fill(value);
    });
  }

  async clickFindTransactionByDateRangeButton() {
    await this.step('Click the button "Find transaction" by date range', 
      async () => {
      await this.findTransactionByDateRange.click();
    });
  }

  async fillFindTransactionFromDateField(value) {
    await this.step('Fill the Find transaction from date field', async () => {
      await this.fieldTransactionFromDate.fill(value);
    });
  }

  async fillFindTransactionToDateField(value) {
    await this.step('Fill the Find transaction to date field', async () => {
      await this.fieldTransactionToDate.fill(value);
    });
  }

  async clickFindTransactionByAmountButton() {
    await this.step('Click the button "Find transaction" by amount',
      async () => {
      await this.findTransactionByAmount.click();
    });
  }

  async fillFindTransactionByAmountField(value) {
    await this.step('Fill the Find transaction by amount field', async () => {
      await this.fieldTransactionByAmount.fill(value);
    });
  }

  async selectFromAccount(accountNumber) {
    await this.step(`Select the '${accountNumber}' account to pay from`, 
      async () => {
      await this.fromAccountSelect
      .selectOption({ label: String(accountNumber) });
    });
  }

  async assertTitleIsVisible() {
    await this.step('Title "Find Transaction" is visible', async () => {
      await expect(this.titleFindTransaction).toBeVisible();
    });
  }

  async assertTitleResultIsVisible() {
    await this.step('Title "Transfer result" is visible', async () => {
      await expect(this.titleTransactionResult).toBeVisible();
    });
  }

  async assertInvalidTransaction(message) {
    await this.step(`The '${message}' error is visible`, async () => {
      await expect(this.page.getByText(message)).toBeVisible();
    });
  }

  transactionRows() {
  return this.page
    .getByRole('row')
    .filter({ has: this.page.getByRole('link') });
}

  async assertTransactionsCount(expectedCount) {
    await this.step(
      `Assert there are ${expectedCount} transactions in the results`,
      async () => {
        await expect(this.titleTransactionResult).toBeVisible();
        await expect(this.transactionRows()).toHaveCount(expectedCount);
    });
  }
}
