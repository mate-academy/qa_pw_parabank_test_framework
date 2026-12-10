import { test as authTest } from './fixturesAuth';
import { AccountsOverviewPage } from '../../src/ui/pages/accounts/AccountsOverviewPage';
import { AccountActivityPage } from '../../src/ui/pages/accounts/AccountActivityPage';
import { OpenNewAccountPage } from '../../src/ui/pages/accounts/OpenNewAccountPage';
import {
  getFirstAccountId,
  openNewAccount,
} from '../../src/ui/actions/accountActions';
import { ACCOUNT_TYPES } from '../../src/ui/constants/bankMessages';

export const test = authTest.extend<{
  accountsOverviewPage: AccountsOverviewPage;
  accountActivityPage: AccountActivityPage;
  openNewAccountPage: OpenNewAccountPage;
  firstAccountId: string;
  secondAccountId: string;
}>({
  accountsOverviewPage: async ({ page }, use) => {
    await use(new AccountsOverviewPage(page));
  },
  accountActivityPage: async ({ page }, use) => {
    await use(new AccountActivityPage(page));
  },
  openNewAccountPage: async ({ page }, use) => {
    await use(new OpenNewAccountPage(page));
  },
  // The account every new user gets after registration
  firstAccountId: async ({ page, loggedInUser }, use) => {
    const accountId = await getFirstAccountId(page);

    await use(accountId);
  },
  // Opening it moves the minimum deposit from the first account
  secondAccountId: async ({ page, firstAccountId }, use) => {
    const accountId = await openNewAccount(
      page,
      ACCOUNT_TYPES.savings,
      firstAccountId,
    );

    await use(accountId);
  },
});
