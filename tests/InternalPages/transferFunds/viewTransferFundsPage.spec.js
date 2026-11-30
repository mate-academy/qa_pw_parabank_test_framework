import { test } from "../../_fixtures/fixtures";

test('Transfer funds', async ({
  homePage,
  registerPage,
  user,
  transferFundsPage,
}) => {
const amount = '123';

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await transferFundsPage.navigation.clickTransferFundsLink();
  await transferFundsPage.assertPageHeaderIsVisible();

  await transferFundsPage.fillAmountField(amount);
  await transferFundsPage.clickTransferButton();
  await transferFundsPage.assertTransferCompleteTextIsVisible();
});
 