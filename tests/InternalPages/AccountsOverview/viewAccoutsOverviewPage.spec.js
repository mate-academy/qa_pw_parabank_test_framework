import { test } from "../../_fixtures/fixtures";

test('Account overview page shows accounts', async ({
  homePage,
  registerPage,
  user,
  accountsOverviewPage,
}) => {

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await accountsOverviewPage.assertPageHeaderIsVisible();
  await accountsOverviewPage.assertAccontTableIsVisible();
  await accountsOverviewPage.waitForFirstRowVisible();
  await accountsOverviewPage.assertAccontTableRowsGreaterThanOne();
}); 
