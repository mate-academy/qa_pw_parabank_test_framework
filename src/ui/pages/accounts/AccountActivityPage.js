import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

// Columns: Date | Transaction | Debit (-) | Credit (+)
const COLUMNS = { date: 0, description: 1, debit: 2, credit: 3 };

export class AccountActivityPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.accountNumber = page.locator('#accountId');
    this.accountType = page.locator('#accountType');
    this.balance = page.locator('#balance');
    this.availableBalance = page.locator('#availableBalance');
    this.monthSelect = page.locator('#month');
    this.transactionTypeSelect = page.locator('#transactionType');
    this.goButton = page.locator('#activityForm').getByRole('button', {
      name: 'Go',
    });
    this.transactionRows = page
      .locator('#transactionTable tbody tr')
      .filter({ visible: true });
    this.noTransactionsMessage = page.locator('#noTransactions');
  }

  transactionCell(row, column) {
    return row.locator('td').nth(COLUMNS[column]);
  }

  async open(accountId) {
    await this.step(`Open 'Account Activity' page`, async () => {
      await this.page.goto(`activity.htm?id=${accountId}`);
    });
  }

  async selectMonth(month) {
    await this.step(`Select the '${month}' activity period`, async () => {
      await this.monthSelect.selectOption(month);
    });
  }

  async selectTransactionType(type) {
    await this.step(`Select the '${type}' transaction type`, async () => {
      await this.transactionTypeSelect.selectOption(type);
    });
  }

  async clickGoButton() {
    await this.step(`Click the 'Go' button`, async () => {
      await this.goButton.click();
    });
  }

  async filterTransactions(month, type) {
    await this.step(`Filter transactions: ${month}, ${type}`, async () => {
      await this.selectMonth(month);
      await this.selectTransactionType(type);
      await this.clickGoButton();
    });
  }

  async getLatestTransaction() {
    return await this.step(`Get the latest transaction`, async () => {
      const row = this.transactionRows.first();

      await expect(row).toBeVisible();

      const link = this.transactionCell(row, 'description').getByRole('link');
      const href = await link.getAttribute('href');

      return {
        id: href.split('id=')[1],
        date: (await this.transactionCell(row, 'date').textContent()).trim(),
        description: (await link.textContent()).trim(),
      };
    });
  }

  async assertAccountDetails(accountId, accountType, balance) {
    await this.step(`Assert the account details`, async () => {
      await expect(this.accountNumber).toHaveText(accountId);
      await expect(this.accountType).toHaveText(accountType);
      await expect(this.balance).toHaveText(balance);
      await expect(this.availableBalance).toHaveText(balance);
    });
  }

  async assertTransactionsCount(count) {
    await this.step(`Assert ${count} transaction(s) are shown`, async () => {
      await expect(this.transactionRows).toHaveCount(count);
    });
  }

  async assertTransactionIsVisible(description, amount) {
    await this.step(`Assert '${description}' ${amount} is shown`, async () => {
      await expect(
        this.transactionRows
          .filter({ hasText: description })
          .filter({ hasText: amount }),
      ).toBeVisible();
    });
  }

  // Only the column of the selected type ('debit' or 'credit') has amounts.
  // Retrying assertions wait until the filtered rows are loaded.
  async assertAllTransactionsHaveType(type) {
    await this.step(`Assert all transactions are '${type}'`, async () => {
      const otherColumn = type === 'debit' ? 'credit' : 'debit';
      const rowsWithAmountIn = column =>
        this.transactionRows.filter({
          has: this.page.locator(
            `td:nth-child(${COLUMNS[column] + 1}):not(:empty)`,
          ),
        });

      await expect(this.transactionRows.first()).toBeVisible();
      await expect(rowsWithAmountIn(otherColumn)).toHaveCount(0);
      await expect(rowsWithAmountIn(type)).toHaveCount(
        await this.transactionRows.count(),
      );
    });
  }

  async assertNoTransactionsMessageIsVisible(message) {
    await this.step(`Assert the '${message}' message is shown`, async () => {
      await expect(this.noTransactionsMessage).toBeVisible();
      await expect(this.noTransactionsMessage).toHaveText(message);
    });
  }
}
