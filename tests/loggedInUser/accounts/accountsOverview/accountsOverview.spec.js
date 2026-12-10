import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';

test('Accounts Overview shows all user accounts and total', async ({
  firstAccountId,
  secondAccountId,
  accountsOverviewPage,
}) => {
  await allure.severity(allure.Severity.CRITICAL);

  await accountsOverviewPage.open();

  await accountsOverviewPage.assertAccountsCount(2);
  await accountsOverviewPage.assertAccountIsVisible(firstAccountId);
  await accountsOverviewPage.assertAccountIsVisible(secondAccountId);
  await accountsOverviewPage.assertTotalIsSumOfBalances();
});

test('Open Account Details from Accounts Overview', async ({
  firstAccountId,
  accountsOverviewPage,
  accountActivityPage,
}) => {
  await allure.severity(allure.Severity.NORMAL);

  await accountsOverviewPage.open();
  await accountsOverviewPage.clickAccountLink(firstAccountId);

  await accountActivityPage.assertPageTitleIsVisible('Account Details');
  await accountActivityPage.assertPageTitleIsVisible('Account Activity');
});
