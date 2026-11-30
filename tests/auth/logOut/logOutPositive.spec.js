import { test } from "../../_fixtures/fixtures";

test('Positive loggin out', async ({
  homePage,
  accountsOverviewPage,
  registerPage,
  user,
}) => {

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await accountsOverviewPage.assertPageHeaderIsVisible();
  await accountsOverviewPage.navigation.clickLogOutLink();
  await homePage.assertLoginButtonIsVisible();
});
