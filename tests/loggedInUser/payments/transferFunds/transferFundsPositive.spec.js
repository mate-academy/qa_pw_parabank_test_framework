import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { TRANSFER_COMPLETE_TITLE } from '../../../../src/ui/constants/bankMessages';
import { formatCurrency } from '../../../../src/common/helpers/formatters';

const amounts = ['1', '25.50', '100'];

test.describe('Transfer funds between own accounts', () => {
  amounts.forEach(amount => {
    test(`Transfer ${amount} between own accounts`, async ({
      firstAccountId,
      secondAccountId,
      transferFundsPage,
      accountActivityPage,
    }) => {
      await allure.severity(allure.Severity.BLOCKER);

      await transferFundsPage.open();
      await transferFundsPage.submitTransferForm(
        amount,
        secondAccountId,
        firstAccountId,
      );

      await transferFundsPage.assertTransferCompleteIsVisible(
        TRANSFER_COMPLETE_TITLE,
        formatCurrency(amount),
        secondAccountId,
        firstAccountId,
      );

      await accountActivityPage.open(firstAccountId);
      await accountActivityPage.assertTransactionIsVisible(
        'Funds Transfer Received',
        formatCurrency(amount),
      );
    });
  });
});
