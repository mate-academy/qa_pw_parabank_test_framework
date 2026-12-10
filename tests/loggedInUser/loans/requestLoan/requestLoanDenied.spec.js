import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  LOAN_STATUS,
  LOAN_DENIED_DOWN_PAYMENT_MESSAGE,
  LOAN_DENIED_AMOUNT_MESSAGE,
} from '../../../../src/ui/constants/bankMessages';

const testParameters = [
  {
    title: 'down payment higher than the balance',
    amount: '100',
    downPayment: '5000',
    message: LOAN_DENIED_DOWN_PAYMENT_MESSAGE,
  },
  {
    title: 'amount too high for the available funds',
    amount: '100000',
    downPayment: '1',
    message: LOAN_DENIED_AMOUNT_MESSAGE,
  },
];

test.describe('Request a denied loan', () => {
  testParameters.forEach(({ title, amount, downPayment, message }) => {
    test(`Request a loan with ${title}`, async ({
      firstAccountId,
      requestLoanPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await requestLoanPage.open();
      await requestLoanPage.submitLoanForm(amount, downPayment, firstAccountId);

      await requestLoanPage.assertLoanDenied(LOAN_STATUS.denied, message);
    });
  });
});
