import { test as base } from '@playwright/test';
import { OverviewPage } from '../../src/ui/pages/OverviewPage';

export const test = base.extend<{
  overviewPage;
}>({
  overviewPage: async ({ page }, use) => {
    const overviewPage = new OverviewPage(page);

    await use(overviewPage);
  },
});