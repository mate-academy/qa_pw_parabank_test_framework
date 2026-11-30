import { test } from "../../_fixtures/fixtures";

test('Sign up positive', async ({
  homePage,
  registerPage,
  user,
}) => {

  await homePage.open();
  await homePage.clickRegisterLink();
  await homePage.assertPageHeaderIsVisible();
  await registerPage.fillCustomerField('firstName', user.firstName);
  await registerPage.fillCustomerField('lastName', user.lastName);
  await registerPage.fillCustomerAddressField('street', user.street);
  await registerPage.fillCustomerAddressField('city', user.city);
  await registerPage.fillCustomerAddressField('state', user.state);
  await registerPage.fillCustomerAddressField('zipCode', user.zipCode);
  await registerPage.fillCustomerField(
    'phoneNumber', user.phoneNumber.toString());
  await registerPage.fillCustomerField('ssn', user.ssn.toString());

  await registerPage.fillCustomerField('username', user.username);
  await registerPage.fillCustomerField('password', user.password);
  await registerPage.fillConfirmPasswordFieldField(user.password);

  await registerPage.clickRegisterButton();
  await registerPage.assertWelcomePageHasUsername(user.username);
});
 