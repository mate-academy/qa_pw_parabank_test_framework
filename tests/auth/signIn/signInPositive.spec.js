import { test } from "../../_fixtures/fixtures";

test('Sign in positive', async ({
  homePage,
  registerPage, 
  user,
  accountsOverviewPage,
}) => {

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await accountsOverviewPage.navigation.clickLogOutLink();

  await homePage.open();
  await homePage.login(user.username, user.password);
  await accountsOverviewPage.assertPageHeaderIsVisible();
});
 