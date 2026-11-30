import { test } from "../../_fixtures/fixtures";

test('Find transactions positive', async ({
  homePage,
  registerPage,
  user,
  findTransactionsPage,
}) => {
const amount = '123';

  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.registerNewUser(user);
  await findTransactionsPage.navigation.clickFindTransactionsLink();
  await findTransactionsPage.assertPageHeaderIsVisible();

  await findTransactionsPage.fillAmountField(amount);
  await findTransactionsPage.clickFindByAmountButton();
  await findTransactionsPage.assertTransactionTesultTextIsVisible();
  await findTransactionsPage.assertTransactionTableIsVisible();
}); 
