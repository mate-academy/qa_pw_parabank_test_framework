import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';

test('Log out user', async ({ loggedInUser, leftMenu, homePage }) => {
  await allure.severity(allure.Severity.CRITICAL);

  await leftMenu.assertWelcomeTextIsVisible(
    loggedInUser.firstName,
    loggedInUser.lastName,
  );
  await leftMenu.clickLogOutLink();

  await homePage.assertLoginPanelIsVisible();
  await leftMenu.assertLogOutLinkIsHidden();
});
