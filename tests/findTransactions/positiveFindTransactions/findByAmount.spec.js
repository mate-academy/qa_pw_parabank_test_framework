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

test('Find transaction by amount', async ({
  findTransactionPage,
  accountDetailsPage,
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
  await findTransactionPage.open();
  await findTransactionPage.fillFindTransactionByAmountField(
    String(TRANSFER_AMOUNT));
  await findTransactionPage.clickFindTransactionByAmountButton();
  await findTransactionPage.assertTransactionsCount(3);
  await accountDetailsPage.assertDebitTransaction(BILL_PAYMENT 
      + newBillPay.name, 
      priceFormatStr(TRANSFER_AMOUNT));
});
