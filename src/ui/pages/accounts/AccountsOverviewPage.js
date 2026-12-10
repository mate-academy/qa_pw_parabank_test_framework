import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';
import { formatCurrency } from '../../../common/helpers/formatters';

export class AccountsOverviewPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.accountTable = page.locator('#accountTable');
    this.accountLinks = this.accountTable.locator('tbody a');
    this.totalRow = this.accountTable
      .locator('tbody tr')
      .filter({ hasText: 'Total' });
  }

  accountRow(accountId) {
    return this.accountTable
      .locator('tbody tr')
      .filter({ has: this.page.getByRole('link', { name: accountId }) });
  }

  async open() {
    await this.step(`Open 'Accounts Overview' page`, async () => {
      await this.page.goto('overview.htm');
    });
  }

  async getFirstAccountId() {
    return await this.step(`Get the first account number`, async () => {
      const firstAccountLink = this.accountLinks.first();

      await expect(firstAccountLink).toBeVisible();

      return (await firstAccountLink.textContent()).trim();
    });
  }

  async clickAccountLink(accountId) {
    await this.step(`Click the '${accountId}' account link`, async () => {
      await this.accountTable.getByRole('link', { name: accountId }).click();
    });
  }

  async assertAccountsCount(count) {
    await this.step(`Assert the table has ${count} account(s)`, async () => {
      await expect(this.accountLinks).toHaveCount(count);
    });
  }

  async assertAccountBalance(accountId, balance) {
    await this.step(`Assert the '${accountId}' account balance`, async () => {
      await expect(this.accountRow(accountId).locator('td').nth(1)).toHaveText(
        balance,
      );
    });
  }

  async assertTotalBalance(total) {
    await this.step(`Assert the total balance is ${total}`, async () => {
      await expect(this.totalRow.locator('td').nth(1)).toHaveText(total);
    });
  }

  async assertAccountIsVisible(accountId) {
    await this.step(`Assert the '${accountId}' account is shown`, async () => {
      await expect(this.accountRow(accountId)).toBeVisible();
    });
  }

  async assertTotalIsSumOfBalances() {
    await this.step(`Assert the total is the sum of balances`, async () => {
      const balanceCells = this.accountTable
        .locator('tbody tr')
        .filter({ has: this.page.getByRole('link') })
        .locator('td:nth-child(2)');
      const balances = await balanceCells.allTextContents();
      const sum = balances.reduce(
        (total, balance) => total + Number(balance.replace(/[$,]/g, '')),
        0,
      );

      await expect(this.totalRow.locator('td').nth(1)).toHaveText(
        formatCurrency(sum),
      );
    });
  }
}
