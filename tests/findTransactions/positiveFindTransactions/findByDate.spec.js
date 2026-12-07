import { test } from '../../_fixtures/fixtures';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';
import { BILL_PAYMENT } from '../../../src/ui/constants/nameTranscation';

let fromAccount;

test.beforeEach(async ({  
  openAccountPage, 
  }) => {
  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
});

test('Find transaction by date', async ({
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
  await findTransactionPage.fillFindTransactionByDateField(dateTransaction);
  await findTransactionPage.clickFindTransactionByDateButton();
  await findTransactionPage.assertTransactionsCount(5);
  await accountDetailsPage.assertDebitTransaction(BILL_PAYMENT 
      + newBillPay.name, 
      priceFormatStr(TRANSFER_AMOUNT));
});
