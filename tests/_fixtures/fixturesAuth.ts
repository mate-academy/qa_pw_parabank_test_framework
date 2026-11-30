import { test as base } from '@playwright/test';
import { HomePage } from '../../src/ui/pages/HomePage';
import { RegisterPage } from '../../src/ui/pages/RegisterPage';
import { ForgotInfoPage } from '../../src/ui/pages/ForgotInfoPage';

export const test = base.extend<{
  registerPage: RegisterPage;
  homePage: HomePage;
  forgotInfoPage: ForgotInfoPage;
}>({
  registerPage: async ({ page }, use) => {
    const registerPage = new RegisterPage(page);

    await use(registerPage);
  },
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);

    await use(homePage);
  },
  forgotInfoPage: async ({ page }, use) => {
    const forgotInfoPage = new ForgotInfoPage(page);

    await use(forgotInfoPage);
  },
}); 