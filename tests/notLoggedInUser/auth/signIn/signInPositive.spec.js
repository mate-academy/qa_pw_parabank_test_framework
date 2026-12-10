import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';

test('Sign in with valid username and password', async ({
  registeredUser,
  homePage,
  leftMenu,
}) => {
  await allure.severity(allure.Severity.BLOCKER);

  await homePage.open();
  await homePage.logIn(registeredUser.username, registeredUser.password);

  await homePage.assertPageTitleIsVisible('Accounts Overview');
  await leftMenu.assertWelcomeTextIsVisible(
    registeredUser.firstName,
    registeredUser.lastName,
  );
});
