import { test } from '../../_fixtures/fixtures';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { BILL_PAYMENT } from '../../../src/ui/constants/nameTranscation';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';

let fromAccount;

test.beforeEach(async ({ openAccountPage }) => {

  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
});

test('The payment appears in the account history', async ({
  billPayPage,
  overviewPage, 
  accountDetailsPage,
  logger
}) => {
  await billPayPage.open();
  await billPayPage.assertTitleIsVisible();
  const newBillPay = await generateNewPayeeData(logger);
  await billPayPage.fillBillPayForm(newBillPay);
  await billPayPage.fillField('amount', TRANSFER_AMOUNT)
  await billPayPage.clickSendPaymentButton();
  await billPayPage.assertBillPayComplete();

  await overviewPage.open();
  await overviewPage.clickNumberAccount(fromAccount);
  await accountDetailsPage.assertTitleIsVisible();
  await accountDetailsPage.assertDebitTransaction(BILL_PAYMENT 
    + newBillPay.name, 
    priceFormatStr(TRANSFER_AMOUNT)
  );
});
