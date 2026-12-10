import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  ACCOUNT_TYPES,
  MINIMUM_DEPOSIT,
} from '../../../../src/ui/constants/bankMessages';
import { formatCurrency } from '../../../../src/common/helpers/formatters';

test('Account Details show number, type and balance', async ({
  secondAccountId,
  accountActivityPage,
}) => {
  await allure.severity(allure.Severity.CRITICAL);

  await accountActivityPage.open(secondAccountId);

  await accountActivityPage.assertAccountDetails(
    secondAccountId,
    ACCOUNT_TYPES.savings,
    formatCurrency(MINIMUM_DEPOSIT),
  );
  await accountActivityPage.assertTransactionIsVisible(
    'Funds Transfer Received',
    formatCurrency(MINIMUM_DEPOSIT),
  );
});
