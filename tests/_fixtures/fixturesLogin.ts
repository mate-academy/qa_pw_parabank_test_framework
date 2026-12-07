import { test as base } from '@playwright/test';
import { LoginPage } from '../../src/ui/pages/LoginPage';

export const test = base.extend<{
  loginPage;
}>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);

    await use(loginPage);
  },
});