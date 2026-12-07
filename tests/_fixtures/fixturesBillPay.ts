import { test as base } from '@playwright/test';
import { BillPayPage } from '../../src/ui/pages/BillPayPage';

export const test = base.extend<{
  billPayPage;
}>({
  billPayPage: async ({ page }, use) => {
    const billPayPage = new BillPayPage(page);

    await use(billPayPage);
  },
});