import { testStep } from '../../common/helpers/pwHelpers';
import { RegisterPage } from '../pages/auth/RegisterPage';
import { HomePage } from '../pages/HomePage';
import { LeftMenu } from '../components/LeftMenu';
import { REGISTER_SUCCESS_MESSAGE } from '../constants/authMessages';

export async function registerUser(page, user, userId = 0) {
  await testStep(
    `Register a new user`,
    async () => {
      const registerPage = new RegisterPage(page, userId);

      await registerPage.open();
      await registerPage.submitRegisterForm(user);
      await registerPage.assertWelcomeMessageIsVisible(
        user.username,
        REGISTER_SUCCESS_MESSAGE,
      );
    },
    userId,
  );
}

export async function logOut(page, userId = 0) {
  await testStep(
    `Log out`,
    async () => {
      const leftMenu = new LeftMenu(page, userId);
      const homePage = new HomePage(page, userId);

      await leftMenu.clickLogOutLink();
      await homePage.assertLoginPanelIsVisible();
    },
    userId,
  );
}
