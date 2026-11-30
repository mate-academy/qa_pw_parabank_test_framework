import { test } from "../../_fixtures/fixtures";

test('Update contact information', async ({
  homePage,
  updateProfilePage,
  registerPage,
  user,
}) => {
const name = 'name';

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await updateProfilePage.navigation.clickUpdateInfoLink();
  await updateProfilePage.assertPageHeaderIsVisible();

  await updateProfilePage.assertFirstNameFieldHaveValue(user.firstName);
  await updateProfilePage.fillFirstNameField(name);
  await updateProfilePage.clickUpdateProfileButton();
  await updateProfilePage.assertProfileUpdated();
  await updateProfilePage.refresh();
  await updateProfilePage.assertFirstNameFieldHaveValue(name);
}); 
