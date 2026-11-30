import { test } from "../../_fixtures/fixtures";
import { 
  AMOUNT_ERROR,
  TRANSACTION_ID_ERROR,
  TRANSACTION_DATE_ERROR,
  DATE_RANGE_ERROR,
  } from "../../../src/common/testData/errors";

test.beforeEach(async ({ homePage, findTransactionsPage }) => {
  const username = 'Magdalen45';
  const password = 'Magdalen45';

  await homePage.open();
  await homePage.login(username, password);
  await findTransactionsPage.navigation.clickFindTransactionsLink();
  await findTransactionsPage.assertPageHeaderIsVisible();
});

test.describe('Find transactions negative tests', () => {

  test('Invalid amount', async ({ findTransactionsPage }) => {
    const amount = 'sdffg';

    await findTransactionsPage.fillAmountField(amount);
    await findTransactionsPage.clickFindByAmountButton();
    await findTransactionsPage.assertAmountErrorIsVisible(AMOUNT_ERROR);
  });

  test('Invalid transaction ID', async ({ findTransactionsPage }) => {
    const id = 'sdffg';

    await findTransactionsPage.fillTransactionIdField(id);
    await findTransactionsPage.clickFindByIdButton();
    await findTransactionsPage.assertTransactionIdErrorIsVisible(
      TRANSACTION_ID_ERROR);
  });

  test('Invalid date format by date', async ({ findTransactionsPage }) => {
    const date = 'sdffg';

    await findTransactionsPage.fillTransactionDateField(date);
    await findTransactionsPage.clickFindByDateButton();
    await findTransactionsPage.assertTransactionDateErrorIsVisible(
      TRANSACTION_DATE_ERROR);
  });

  test('Invalid date format by date range', async ({ 
    findTransactionsPage 
  }) => {
    const date = 'sdffg';

    await findTransactionsPage.fillFromDateField(date);
    await findTransactionsPage.fillToDateField(date);
    await findTransactionsPage.clickFindByDateRangeButton();
    await findTransactionsPage.assertDateRangeErrorIsVisible(
      DATE_RANGE_ERROR);
  });
});
