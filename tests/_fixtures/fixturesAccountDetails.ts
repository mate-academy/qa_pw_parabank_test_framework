import { test as base } from '@playwright/test';
import { AccountDetailsPage } from '../../src/ui/pages/AccountDetailsPage';

export const test = base.extend<{
  accountDetailsPage;
}>({
  accountDetailsPage: async ({ page }, use) => {
    const accountDetailsPage = new AccountDetailsPage(page);

    await use(accountDetailsPage);
  },
});