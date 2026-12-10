import { test as genericTest } from './fixturesGeneric';
import { HomePage } from '../../src/ui/pages/HomePage';
import { RegisterPage } from '../../src/ui/pages/auth/RegisterPage';
import { ForgotLoginInfoPage } from '../../src/ui/pages/auth/ForgotLoginInfoPage';
import { LeftMenu } from '../../src/ui/components/LeftMenu';
import { registerUser, logOut } from '../../src/ui/actions/authActions';
import { User } from './fixtureTypes';

export const test = genericTest.extend<{
  homePage: HomePage;
  registerPage: RegisterPage;
  forgotLoginInfoPage: ForgotLoginInfoPage;
  leftMenu: LeftMenu;
  registeredUser: User;
  loggedInUser: User;
}>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  registerPage: async ({ page }, use) => {
    await use(new RegisterPage(page));
  },
  forgotLoginInfoPage: async ({ page }, use) => {
    await use(new ForgotLoginInfoPage(page));
  },
  leftMenu: async ({ page }, use) => {
    await use(new LeftMenu(page));
  },
  // A registered user who is logged out (for sign in tests)
  registeredUser: async ({ page, user }, use) => {
    await registerUser(page, user);
    await logOut(page);

    await use(user);
  },
  // A registered user who stays logged in (for bank features tests)
  loggedInUser: async ({ page, user }, use) => {
    await registerUser(page, user);

    await use(user);
  },
});
