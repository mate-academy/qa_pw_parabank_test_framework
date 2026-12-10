import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  ACCOUNT_TYPES,
  ACCOUNT_OPENED_TITLE,
  MINIMUM_DEPOSIT,
} from '../../../../src/ui/constants/bankMessages';
import { formatCurrency } from '../../../../src/common/helpers/formatters';

test.describe('Open New Account', () => {
  Object.values(ACCOUNT_TYPES).forEach(accountType => {
    test(`Open a new ${accountType} account`, async ({
      firstAccountId,
      openNewAccountPage,
      accountsOverviewPage,
      accountActivityPage,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      await openNewAccountPage.open();
      await openNewAccountPage.selectAccountType(accountType);
      await openNewAccountPage.selectFromAccount(firstAccountId);
      await openNewAccountPage.clickOpenNewAccountButton();

      await openNewAccountPage.assertAccountOpenedMessageIsVisible(
        ACCOUNT_OPENED_TITLE,
      );
      const newAccountId = await openNewAccountPage.getNewAccountId();

      await accountsOverviewPage.open();
      await accountsOverviewPage.assertAccountIsVisible(newAccountId);

      await accountActivityPage.open(newAccountId);
      await accountActivityPage.assertAccountDetails(
        newAccountId,
        accountType,
        formatCurrency(MINIMUM_DEPOSIT),
      );
    });
  });
});
