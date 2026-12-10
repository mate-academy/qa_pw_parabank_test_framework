import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  LOAN_STATUS,
  LOAN_APPROVED_MESSAGE,
} from '../../../../src/ui/constants/bankMessages';

// Small loans with a down payment lower than the account balance
const testParameters = [
  { amount: '50', downPayment: '5' },
  { amount: '100', downPayment: '10' },
];

test.describe('Request an approved loan', () => {
  testParameters.forEach(({ amount, downPayment }) => {
    test(`Request a loan of ${amount} with ${downPayment} down`, async ({
      firstAccountId,
      requestLoanPage,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      await requestLoanPage.open();
      await requestLoanPage.submitLoanForm(amount, downPayment, firstAccountId);

      await requestLoanPage.assertLoanApproved(
        LOAN_STATUS.approved,
        LOAN_APPROVED_MESSAGE,
      );
    });
  });
});
