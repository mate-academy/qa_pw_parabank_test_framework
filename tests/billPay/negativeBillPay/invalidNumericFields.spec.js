import { test } from '../../_fixtures/fixtures';
import { INVALID_NUMERIC_VALUES } from '../../../src/ui/constants/invalidData'; 
import { INVALID_NUMBER,
  INVALID_AMOUNT,
 } from '../../../src/ui/constants/billPayErrorMessages';
 import { generateNewPayeeData } from '../../../src/common/testData/generateNewPayeeData';

const fields = [
  { field: 'accountNumber', error: 'accountNumberInvalid', 
    message: INVALID_NUMBER },
  { field: 'verifyAccountNumber', error: 'verifyAccountNumberInvalid', 
    message: INVALID_NUMBER },
  { field: 'amount', error: 'amountInvalid', message: INVALID_AMOUNT },
]

const values = [
  { value: INVALID_NUMERIC_VALUES.letters, title: 'letters' },
  { value: INVALID_NUMERIC_VALUES.specialCharacters, 
    title: 'special characters' },
]

fields.forEach(({ field, error, message }) => {
  values.forEach(({ value, title }) => {
    test(`Bill pay with ${title} in ${field}`, async ({
      billPayPage,
      logger,
    }) => {
      const payee = generateNewPayeeData(logger);

      await billPayPage.open();
      await billPayPage.fillBillPayForm(payee);
      await billPayPage.fillField(field, value);
      await billPayPage.clickSendPaymentButton();

      await billPayPage.assertFieldErrorMessage(error, message);
    });
  });
});
