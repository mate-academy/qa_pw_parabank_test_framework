import { test } from "../../_fixtures/fixtures";

test('Opening new account', async ({
  homePage,
  registerPage,
  user,
  openNewAccountPage,
}) => {
  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await openNewAccountPage.navigation.clickOpenNewAccLink();
  await openNewAccountPage.assertPageHeaderIsVisible();
  await openNewAccountPage.assertAccountComboboxHasValue();
  await openNewAccountPage.clickOpenNewAccButton();
  await openNewAccountPage.assertAccountOpened();
});
 