import { test } from "../../_fixtures/fixtures";

test('Bill pay by user data', async ({
  homePage,
  registerPage,
  user,
  billPayPage,
}) => {
const amount = '123';

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await billPayPage.navigation.clickBillPayLink();
  await billPayPage.assertPageHeaderIsVisible();

  await billPayPage.fillCustomerField('name', user.firstName);
  await billPayPage.fillCustomerAddressField('street', user.street);
  await billPayPage.fillCustomerAddressField('city', user.city);
  await billPayPage.fillCustomerAddressField('state', user.state);
  await billPayPage.fillCustomerAddressField('zipCode', user.zipCode);
  await billPayPage.fillCustomerField(
    'phoneNumber', user.phoneNumber.toString());
  await billPayPage.fillCustomerField('accountNumber', '11111');
  await billPayPage.fillVerifyAccountField('11111');
  await billPayPage.fillAmountField(amount);
  await billPayPage.clickSendPaymentButton();

  await billPayPage.assertPaymentCompleteTextIsVisible();
});
 