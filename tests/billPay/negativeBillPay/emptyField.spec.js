import { test } from '../../_fixtures/fixtures';
import * as errors from '../../../src/ui/constants/billPayErrorMessages';
// import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';

const testParameters = [
  { field: 'name', message: errors.PAYEE_NAME_REQUIRED },
  { field: 'address', message: errors.ADDRESS_REQUIRED },
  { field: 'city', message: errors.CITY_REQUIRED },
  { field: 'state', message: errors.STATE_REQUIRED },
  { field: 'zipCode', message: errors.ZIP_CODE_REQUIRED },
  { field: 'phone', message: errors.PHONE_REQUIRED },
  { field: 'accountNumber', message: errors.ACCOUNT_REQUIRED },
  { field: 'verifyAccountNumber', message: errors.VERIFY_ACCOUNT_REQUIRED },
  { field: 'amount', message: errors.AMOUNT_REQUIRED },
]
 
testParameters.forEach(({ field, message }) => {
  test(`Bill pay with empty ${field}`, async ({ billPayPage, logger }) => {
    await billPayPage.open();
    const newPayeeData = await generateNewPayeeData(logger);
    await billPayPage.fillBillPayForm(newPayeeData);
    await billPayPage.fillField(field, '');

    await billPayPage.clickSendPaymentButton();

    await billPayPage.assertFieldErrorMessage(field, message);
  })
});
