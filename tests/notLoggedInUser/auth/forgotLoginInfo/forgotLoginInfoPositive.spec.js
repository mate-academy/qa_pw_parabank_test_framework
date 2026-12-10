import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { LOOKUP_SUCCESS_MESSAGE } from '../../../../src/ui/constants/authMessages';

test('Find login info with valid customer data', async ({
  registeredUser,
  homePage,
  forgotLoginInfoPage,
  leftMenu,
}) => {
  await allure.severity(allure.Severity.CRITICAL);

  await homePage.open();
  await homePage.clickForgotLoginInfoLink();
  await forgotLoginInfoPage.submitLookupForm(registeredUser);

  await forgotLoginInfoPage.assertLoginInfoIsVisible(
    registeredUser.username,
    registeredUser.password,
    LOOKUP_SUCCESS_MESSAGE,
  );
  await leftMenu.assertLogOutLinkIsVisible();
});
