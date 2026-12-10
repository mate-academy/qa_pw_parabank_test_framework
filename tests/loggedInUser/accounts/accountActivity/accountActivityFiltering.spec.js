import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  TRANSACTION_TYPES,
  NO_TRANSACTIONS_MESSAGE,
} from '../../../../src/ui/constants/bankMessages';
import {
  transferFunds,
  getLatestTransaction,
} from '../../../../src/ui/actions/accountActions';
import {
  monthNameFromDate,
  otherMonthName,
} from '../../../../src/common/helpers/formatters';

const TRANSFER_AMOUNT = 30;

// The first account has 2 transactions: a debit (deposit for the second
// account) and a credit (the transfer back). Month is computed from the
// transaction date, because the server date can differ from the local one.
const testParameters = [
  {
    title: 'all months and all types',
    month: () => 'All',
    type: TRANSACTION_TYPES.all,
    count: 2,
  },
  {
    title: 'debit type',
    month: () => 'All',
    type: TRANSACTION_TYPES.debit,
    count: 1,
  },
  {
    title: 'credit type',
    month: () => 'All',
    type: TRANSACTION_TYPES.credit,
    count: 1,
  },
  {
    title: 'month of the transactions',
    month: date => monthNameFromDate(date),
    type: TRANSACTION_TYPES.all,
    count: 2,
  },
];

test.describe('Account Activity filtering', () => {
  let transactionDate;

  test.beforeEach(async ({ page, firstAccountId, secondAccountId }) => {
    await transferFunds(page, TRANSFER_AMOUNT, secondAccountId, firstAccountId);

    transactionDate = (await getLatestTransaction(page, firstAccountId)).date;
  });

  testParameters.forEach(({ title, month, type, count }) => {
    test(`Filter account activity by ${title}`, async ({
      firstAccountId,
      accountActivityPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await accountActivityPage.open(firstAccountId);
      await accountActivityPage.filterTransactions(
        month(transactionDate),
        type,
      );

      await accountActivityPage.assertTransactionsCount(count);
    });
  });

  test('Debit filter shows only debit transactions', async ({
    firstAccountId,
    accountActivityPage,
  }) => {
    await allure.severity(allure.Severity.NORMAL);

    await accountActivityPage.open(firstAccountId);
    await accountActivityPage.filterTransactions(
      'All',
      TRANSACTION_TYPES.debit,
    );

    await accountActivityPage.assertAllTransactionsHaveType('debit');
  });

  test('Credit filter shows only credit transactions', async ({
    firstAccountId,
    accountActivityPage,
  }) => {
    await allure.severity(allure.Severity.NORMAL);

    await accountActivityPage.open(firstAccountId);
    await accountActivityPage.filterTransactions(
      'All',
      TRANSACTION_TYPES.credit,
    );

    await accountActivityPage.assertAllTransactionsHaveType('credit');
  });

  test('Filter by month without transactions', async ({
    firstAccountId,
    accountActivityPage,
  }) => {
    await allure.severity(allure.Severity.MINOR);

    const emptyMonth = otherMonthName(monthNameFromDate(transactionDate));

    await accountActivityPage.open(firstAccountId);
    await accountActivityPage.filterTransactions(
      emptyMonth,
      TRANSACTION_TYPES.all,
    );

    await accountActivityPage.assertNoTransactionsMessageIsVisible(
      NO_TRANSACTIONS_MESSAGE,
    );
  });
});
