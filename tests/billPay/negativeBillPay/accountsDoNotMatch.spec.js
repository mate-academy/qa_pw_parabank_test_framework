import { test } from '../../_fixtures/fixtures';
import { ACCOUNT_DID_NOT_MATCH } from '../../../src/ui/constants/billPayErrorMessages';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';

test('Accounts do not match', async ({
  billPayPage,
  logger
}) => {
  const wrongAccount = String(Math.floor(10000 + Math.random() * 90000));
  await billPayPage.open();
  const newPayeeData = await generateNewPayeeData(logger);
  await billPayPage.fillBillPayForm(newPayeeData);
  await billPayPage.fillField('verifyAccountNumber', wrongAccount);
  await billPayPage.clickSendPaymentButton();
  await billPayPage.assertFieldErrorMessage('notVerifyAccountNumber', 
    ACCOUNT_DID_NOT_MATCH);
});