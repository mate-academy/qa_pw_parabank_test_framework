import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

// Every search type has its own fields, button and error
const SEARCH_TYPES = {
  id: {
    fields: ['transactionId'],
    button: 'findById',
    error: 'transactionIdError',
  },
  date: {
    fields: ['transactionDate'],
    button: 'findByDate',
    error: 'transactionDateError',
  },
  dateRange: {
    fields: ['fromDate', 'toDate'],
    button: 'findByDateRange',
    error: 'dateRangeError',
  },
  amount: { fields: ['amount'], button: 'findByAmount', error: 'amountError' },
};

export class FindTransactionsPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.accountSelect = page.locator('#accountId');
    this.resultContainer = page.locator('#resultContainer');
    this.resultRows = page.locator('#transactionBody tr');
  }

  async open() {
    await this.step(`Open 'Find Transactions' page`, async () => {
      await this.page.goto('findtrans.htm');
    });
  }

  async selectAccount(accountId) {
    await this.step(`Select the '${accountId}' account`, async () => {
      await this.accountSelect.selectOption(accountId);
    });
  }

  // `values` go to the search fields in order, e.g. [fromDate, toDate]
  async findTransactions(searchType, values) {
    await this.step(`Find transactions by '${searchType}'`, async () => {
      const { fields, button } = SEARCH_TYPES[searchType];

      for (let i = 0; i < fields.length; i++) {
        await this.page.locator(`#${fields[i]}`).fill(values[i] ?? '');
      }

      await this.page.locator(`#${button}`).click();
    });
  }

  async assertTransactionIsFound(description, amount) {
    await this.step(`Assert '${description}' ${amount} is found`, async () => {
      await expect(this.resultContainer).toBeVisible();
      await expect(
        this.resultRows
          .filter({ hasText: description })
          .filter({ hasText: amount })
          .first(),
      ).toBeVisible();
    });
  }

  async assertResultsCount(count) {
    await this.step(`Assert ${count} transaction(s) are found`, async () => {
      await expect(this.resultContainer).toBeVisible();
      await expect(this.resultRows).toHaveCount(count);
    });
  }

  async assertSearchErrorIsVisible(searchType, message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      const errorLocator = this.page.locator(
        `#${SEARCH_TYPES[searchType].error}`,
      );

      await expect(errorLocator).toHaveText(message);
      await expect(this.resultContainer).toBeHidden();
    });
  }
}
