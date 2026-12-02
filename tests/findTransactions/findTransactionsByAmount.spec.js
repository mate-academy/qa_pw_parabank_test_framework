import { test } from '../_fixtures/fixtures';
import * as allure from 'allure-js-commons';


test(`Find transactions by amount`, async({
    billPaymentData,
    userHomePage,
    mainAccountId,
    findTransactionsPage
    }) => {

    await allure.severity('critical');
    await userHomePage.clickfindTransactionsButton();
    await findTransactionsPage.selectAnAccount(mainAccountId);
    await findTransactionsPage.fillFindByAmountField(billPaymentData.amount);
    await findTransactionsPage.clickFindByAmountButton();
    await findTransactionsPage.assertTransactionFoundByPayeeNameIsVisible(billPaymentData.payeeName);

});