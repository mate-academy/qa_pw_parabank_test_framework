import { test as base } from '@playwright/test';
import { FindTranscationsPage } from '../../src/ui/pages/FindTransactionsPage';

export const test = base.extend<{
  findTransactionPage;
}>({
  findTransactionPage: async ({ page }, use) => {
    const findTransactionPage = new FindTranscationsPage(page);

    await use(findTransactionPage);
  },
});