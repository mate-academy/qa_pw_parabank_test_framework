import { test } from '../../_fixtures/fixtures';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';
import { BILL_PAYMENT } from '../../../src/ui/constants/nameTranscation';
import { shiftDate } from '../../../src/common/testData/shiftDate';

let fromAccount;

test.beforeEach(async ({ openAccountPage }) => {
  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
});

test('Find transaction by date range', async ({
  findTransactionPage,
  accountDetailsPage,
  transactionDetailsPage,
  billPayPage, 
  overviewPage,
  logger,
}) => {
  await billPayPage.open();
  const newBillPay = await generateNewPayeeData(logger);
  await billPayPage.fillBillPayForm(newBillPay);
  await billPayPage.fillField('amount', TRANSFER_AMOUNT)
  await billPayPage.clickSendPaymentButton();
  await billPayPage.assertBillPayComplete();

  await overviewPage.open();
  await overviewPage.clickNumberAccount(fromAccount);

  await accountDetailsPage.billPaymentLinkClick(newBillPay.name);

  const dateTransaction = await transactionDetailsPage.getDate();
  await findTransactionPage.open();
  await findTransactionPage.fillFindTransactionFromDateField(
    shiftDate(dateTransaction, -1));
  await findTransactionPage.fillFindTransactionToDateField(
    shiftDate(dateTransaction, 1));
  await findTransactionPage.clickFindTransactionByDateRangeButton();
  await findTransactionPage.assertTransactionsCount(6);
  await accountDetailsPage.assertDebitTransaction(BILL_PAYMENT 
      + newBillPay.name, 
      priceFormatStr(TRANSFER_AMOUNT));
});
