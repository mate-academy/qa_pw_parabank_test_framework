import { test } from "../../_fixtures/fixtures";

test('Request loan', async ({
  homePage,
  registerPage,
  user,
  requestLoanPage,
}) => {
const amount = '123';

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await requestLoanPage.navigation.clickRequestLoanLink();
  await requestLoanPage.assertPageHeaderIsVisible();

  await requestLoanPage.fillAmountField(amount);
  await requestLoanPage.fillDownPaymentField(amount);
  await requestLoanPage.clickApplyLoanButton();
  await requestLoanPage.assertLoanStatusIsApproved();
  await requestLoanPage.clickNewAccLink();
});
 