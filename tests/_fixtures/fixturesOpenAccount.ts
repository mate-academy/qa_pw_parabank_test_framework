import { test as base } from '@playwright/test';
import { OpenAccountPage } from '../../src/ui/pages/OpenAccountPage';

export const test = base.extend<{
  openAccountPage;
}>({
  openAccountPage: async ({ page }, use) => {
    const openAccountPage = new OpenAccountPage(page);

    await use(openAccountPage);
  },
});