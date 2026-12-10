import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  transferFunds,
  getLatestTransaction,
} from '../../../../src/ui/actions/accountActions';
import { formatCurrency } from '../../../../src/common/helpers/formatters';

const TRANSFER_AMOUNT = 30;

// The first account has 2 transactions on the same date: a debit (deposit
// for the second account) and a credit (the transfer back).
// Search values are built from the latest transaction of the account.
const testParameters = [
  {
    searchType: 'id',
    values: transaction => [transaction.id],
    count: 1,
  },
  {
    searchType: 'date',
    values: transaction => [transaction.date],
    count: 2,
  },
  {
    searchType: 'dateRange',
    values: transaction => [transaction.date, transaction.date],
    count: 2,
  },
  {
    searchType: 'amount',
    values: () => [String(TRANSFER_AMOUNT)],
    count: 1,
  },
];

test.describe('Find transactions', () => {
  let latestTransaction;

  test.beforeEach(async ({ page, firstAccountId, secondAccountId }) => {
    await transferFunds(page, TRANSFER_AMOUNT, secondAccountId, firstAccountId);

    latestTransaction = await getLatestTransaction(page, firstAccountId);
  });

  testParameters.forEach(({ searchType, values, count }) => {
    test(`Find transactions by ${searchType}`, async ({
      firstAccountId,
      findTransactionsPage,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      await findTransactionsPage.open();
      await findTransactionsPage.selectAccount(firstAccountId);
      await findTransactionsPage.findTransactions(
        searchType,
        values(latestTransaction),
      );

      await findTransactionsPage.assertResultsCount(count);
    });
  });

  test('Found transaction has correct description and amount', async ({
    firstAccountId,
    findTransactionsPage,
  }) => {
    await allure.severity(allure.Severity.NORMAL);

    await findTransactionsPage.open();
    await findTransactionsPage.selectAccount(firstAccountId);
    await findTransactionsPage.findTransactions('amount', [
      String(TRANSFER_AMOUNT),
    ]);

    await findTransactionsPage.assertTransactionIsFound(
      'Funds Transfer Received',
      formatCurrency(TRANSFER_AMOUNT),
    );
  });
});
