import { test as base } from '@playwright/test';
import { RegisterPage } from '../../src/ui/pages/RegisterPage';

export const test = base.extend<{
  registerPage;
}>({
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);

    await use(registerPage);
  },
});