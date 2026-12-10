import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { BILL_PAY_ERRORS } from '../../../../src/ui/constants/bankMessages';

// `changes` overwrite the valid payee data, `error` is the expected error
const testParameters = [
  { title: 'empty payee name', changes: { name: '' }, error: 'name' },
  { title: 'empty address', changes: { street: '' }, error: 'street' },
  { title: 'empty city', changes: { city: '' }, error: 'city' },
  { title: 'empty state', changes: { state: '' }, error: 'state' },
  { title: 'empty zip code', changes: { zipCode: '' }, error: 'zipCode' },
  {
    title: 'empty phone number',
    changes: { phoneNumber: '' },
    error: 'phoneNumber',
  },
  {
    title: 'empty account number',
    changes: { accountNumber: '' },
    error: 'accountEmpty',
    message: BILL_PAY_ERRORS.accountEmpty,
  },
  {
    title: 'empty verify account',
    changes: { verifyAccount: '' },
    error: 'verifyAccountEmpty',
    message: BILL_PAY_ERRORS.accountEmpty,
  },
  {
    title: 'letters in account number',
    changes: { accountNumber: 'abc', verifyAccount: 'abc' },
    error: 'accountInvalid',
  },
  {
    title: 'not matching account numbers',
    changes: { verifyAccount: '1' },
    error: 'accountsMismatch',
  },
  { title: 'empty amount', changes: { amount: '' }, error: 'amountEmpty' },
  {
    title: 'letters in amount',
    changes: { amount: 'abc' },
    error: 'amountInvalid',
  },
];

test.describe('Pay a bill with invalid data', () => {
  testParameters.forEach(({ title, changes, error, message }) => {
    test(`Pay a bill with ${title}`, async ({
      firstAccountId,
      payee,
      billPayPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await billPayPage.open();
      await billPayPage.submitBillPayForm(
        { ...payee, ...changes },
        firstAccountId,
      );

      await billPayPage.assertFieldErrorIsVisible(
        error,
        message ?? BILL_PAY_ERRORS[error],
      );
    });
  });
});
