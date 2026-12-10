import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { BILL_PAYMENT_COMPLETE_TITLE } from '../../../../src/ui/constants/bankMessages';
import { formatCurrency } from '../../../../src/common/helpers/formatters';

const amounts = ['5', '12.75', '50'];

test.describe('Pay a bill', () => {
  amounts.forEach(amount => {
    test(`Pay a bill of ${amount}`, async ({
      firstAccountId,
      payee,
      billPayPage,
      accountActivityPage,
    }) => {
      await allure.severity(allure.Severity.BLOCKER);

      await billPayPage.open();
      await billPayPage.submitBillPayForm({ ...payee, amount }, firstAccountId);

      await billPayPage.assertPaymentCompleteIsVisible(
        BILL_PAYMENT_COMPLETE_TITLE,
        payee.name,
        formatCurrency(amount),
      );

      await accountActivityPage.open(firstAccountId);
      await accountActivityPage.assertTransactionIsVisible(
        `Bill Payment to ${payee.name}`,
        formatCurrency(amount),
      );
    });
  });
});
