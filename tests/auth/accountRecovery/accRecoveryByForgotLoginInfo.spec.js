import { test } from "../../_fixtures/fixtures";

test('Account recovery by forgot login info page', async ({
  homePage,
  registerPage,
  accountsOverviewPage,
  forgotInfoPage,
  user,
}) => {
  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await accountsOverviewPage.navigation.clickLogOutLink();
  await homePage.assertLoginButtonIsVisible();
  await homePage.clickForgotLoginInfoLink();

  await forgotInfoPage.fillCustomerField('firstName', user.firstName);
  await forgotInfoPage.fillCustomerField('lastName', user.lastName);
  await forgotInfoPage.fillCustomerAddressField('street', user.street);
  await forgotInfoPage.fillCustomerAddressField('city', user.city);
  await forgotInfoPage.fillCustomerAddressField('state', user.state);
  await forgotInfoPage.fillCustomerAddressField('zipCode', user.zipCode);
  await forgotInfoPage.fillCustomerField('ssn', user.ssn.toString());
  await forgotInfoPage.clickFindLoginInfo();

  await forgotInfoPage.assertLoginInfoTextContainInfo(user.username);
  await forgotInfoPage.assertLoginInfoTextContainInfo(user.password);
});
