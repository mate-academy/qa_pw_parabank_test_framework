import { test as base } from '@playwright/test';
import { TransactionDetailsPage } from '../../src/ui/pages/TransactionDetailsPage';

export const test = base.extend<{
  transactionDetailsPage;
}>({
  transactionDetailsPage: async ({ page }, use) => {
    const transactionDetailsPage = new TransactionDetailsPage(page);

    await use(transactionDetailsPage);
  },
});