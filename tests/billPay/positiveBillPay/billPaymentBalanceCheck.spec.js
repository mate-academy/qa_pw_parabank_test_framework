import { test } from '../../_fixtures/fixtures';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';

let fromAccount;

test.beforeEach(async ({  openAccountPage }) => {
  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
});

test('After the payment, the account balance decreased' 
  + 'by exactly the payment amount', async ({
    billPayPage,
    overviewPage,
    logger 
  }) => {
    await overviewPage.open();
    const fromBefore = await overviewPage.getAccountBalance(fromAccount);
    const totalBefore = await overviewPage.getTotalBalance();

    await billPayPage.open();
    await billPayPage.assertTitleIsVisible();
    const newBillPay = await generateNewPayeeData(logger);
    await billPayPage.fillBillPayForm(newBillPay);
    await billPayPage.fillField('amount', TRANSFER_AMOUNT)
    await billPayPage.clickSendPaymentButton();
    await billPayPage.assertBillPayComplete();

    await overviewPage.open();
    await overviewPage.assertAccountBalance(
    fromAccount,
    priceFormatStr(fromBefore - TRANSFER_AMOUNT),
    );
    await overviewPage.assertTotalBalance(
      priceFormatStr(totalBefore - TRANSFER_AMOUNT));
  });
