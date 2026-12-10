import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { FIND_TRANSACTIONS_ERRORS } from '../../../../src/ui/constants/bankMessages';

const testParameters = [
  {
    title: 'empty transaction ID',
    searchType: 'id',
    values: [''],
    message: FIND_TRANSACTIONS_ERRORS.transactionId,
  },
  {
    title: 'empty date',
    searchType: 'date',
    values: [''],
    message: FIND_TRANSACTIONS_ERRORS.date,
  },
  {
    title: 'wrong date format',
    searchType: 'date',
    values: ['2026/12/10'],
    message: FIND_TRANSACTIONS_ERRORS.date,
  },
  {
    title: 'empty date range',
    searchType: 'dateRange',
    values: ['', ''],
    message: FIND_TRANSACTIONS_ERRORS.date,
  },
  {
    title: 'empty amount',
    searchType: 'amount',
    values: [''],
    message: FIND_TRANSACTIONS_ERRORS.amount,
  },
  {
    title: 'letters in amount',
    searchType: 'amount',
    values: ['abc'],
    message: FIND_TRANSACTIONS_ERRORS.amount,
  },
];

test.describe('Find transactions with invalid data', () => {
  testParameters.forEach(({ title, searchType, values, message }) => {
    test(`Find transactions with ${title}`, async ({
      firstAccountId,
      findTransactionsPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await findTransactionsPage.open();
      await findTransactionsPage.selectAccount(firstAccountId);
      await findTransactionsPage.findTransactions(searchType, values);

      await findTransactionsPage.assertSearchErrorIsVisible(
        searchType,
        message,
      );
    });
  });
});
