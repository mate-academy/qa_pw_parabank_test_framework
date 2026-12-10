import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { REGISTER_SUCCESS_MESSAGE } from '../../../../src/ui/constants/authMessages';

test('Register a new user with valid data', async ({
  user,
  registerPage,
  leftMenu,
}) => {
  await allure.severity(allure.Severity.BLOCKER);

  await registerPage.open();
  await registerPage.submitRegisterForm(user);

  await registerPage.assertWelcomeMessageIsVisible(
    user.username,
    REGISTER_SUCCESS_MESSAGE,
  );
  await leftMenu.assertWelcomeTextIsVisible(user.firstName, user.lastName);
  await leftMenu.assertLogOutLinkIsVisible();
});
