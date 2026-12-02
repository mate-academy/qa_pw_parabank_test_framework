import { test } from '../_fixtures/fixtures';
import { generatePayeeData } from '../../src/common/helpers/generatePayeeData';
import { generateValidAmount } from '../../src/common/helpers/generateAmounts';
import { balanceAfterBillPayment, formatBalance } from '../../src/common/helpers/calculateBalanceAfterTransfer';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'valid amount',
        amount : generateValidAmount(),
    },
    {
        testName : 'amount is equal $0.00',
        amount : '0.00',
    },
    {
        testName : 'bigger amount that is available on the account',
        amount : '10000.00',
    }
];

parameters.forEach(({ testName, amount }) => {
    test.describe('Bill pay positive', () => {
        test(`Pay bill with ${testName}`, async({ 
    page, 
    registeredUser, 
    mainAccountId, 
    userHomePage, 
    accountOverviewPage,
    billPayPage
}) => {
    await allure.severity('blocker');
    await userHomePage.clickBillPayButton();
    const payee = generatePayeeData();
    await billPayPage.fillPaymentForm(payee, amount, mainAccountId);
    await billPayPage.clickSendPaymentButton();
    await billPayPage.assertBillComletedMessageIsVisible();
    const balanceAfterPayment = balanceAfterBillPayment(amount);
    const formattedAmount = formatBalance(balanceAfterPayment);
    await userHomePage.clickAccountOverviewButton();
    await accountOverviewPage.assertMainAccountHasCorrectAmountAfterTransf(mainAccountId, formattedAmount);
        });
    });
})