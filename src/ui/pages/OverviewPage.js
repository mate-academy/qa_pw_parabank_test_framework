import { expect, testStep } from '../../common/helpers/pwHelpers';

export class OverviewPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.titleAccountOverview = page.getByRole('heading', 
      { name: 'Accounts Overview' });
    this.totalCell = page.getByRole('row').filter({ hasText: 'Total' })
      .getByRole('cell').nth(1);
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }
  async open() {
    await this.step(`Open 'Overview' page`, async () => {
      await this.page.goto('overview.htm');
    });
  }

  async clickNumberAccount(value) {
    await this.step(`Click the account number ${value} link`, async () => {
      await this.page.getByRole('link', { name: String(value), 
        exact: true, }).click();
    });
  }

  async assertTitleIsVisible() {
    await this.step('Title "Account Overview" is visible', async () => {
      await expect(this.titleAccountOverview).toBeVisible();
    });
  }

  async assertNumberAccountIsVisible(value) {
    await this.step(`Number account to have number${value}`, async () => {
      await expect(this.page.getByRole('cell', { name: String(value), 
        exact: true }))
      .toHaveText(value);
    });
  }

  async assertAccountBalance(accountNumber, formattedAmount) {
    await this.step(`Balance for account '${accountNumber}'`
     + `is '${formattedAmount}'`, async () => {
      const row = this.page.getByRole('row', 
        { name: new RegExp(String(accountNumber)) });
    await expect(row).toContainText(formattedAmount);
    });
  }

  async getAccountBalance(accountNumber) {
  return await this.step(
    `Read the balance of account '${accountNumber}'`,
    async () => {
      const row = this.accountRows().filter({
        hasText: String(accountNumber),
      });

      await expect(row).toBeVisible();

      const balanceText = await row.getByRole('cell').nth(1).innerText();

      return Number(balanceText.replace(/[^0-9.-]/g, ''));
      },
    );
  }

  async assertTransactionSuccess(transactionName, formattedAmount) {
    await this.step(`Transaction '${transactionName}' contains amount 
      '${formattedAmount}'`, async () => {
    const row = this.page
        .getByRole('row')
        .filter({ hasText: transactionName });
    await expect(row).toContainText(formattedAmount);
    });
  }

  accountRows() {
  return this.page
    .getByRole('row')
    .filter({ has: this.page.getByRole('link') });
  }

  async getAccountsCount() {
    return await this.step('Read the number of accounts', async () => {
      await expect(this.titleAccountOverview).toBeVisible();
      await expect(this.accountRows().first()).toBeVisible();

      return await this.accountRows().count();
    });
  }

  async assertAccountsCount(expectedCount) {
    await this.step(`Assert there are ${expectedCount} accounts`, async () => {
      await expect(this.accountRows()).toHaveCount(expectedCount);
    });
  }

  async getTotalBalance() {
    return await this.step('Read the total balance', async () => {
      await expect(this.totalCell).toBeVisible();

      const totalText = await this.totalCell.innerText();

      return Number(totalText.replace(/[^0-9.-]/g, ''));
    });
  }

  async assertTotalBalance(expectedAmountStr) {
    await this.step(`Assert the total balance is '${expectedAmountStr}'`,
       async () => {
      await expect(this.totalCell).toHaveText(expectedAmountStr);
    });
  }
}
