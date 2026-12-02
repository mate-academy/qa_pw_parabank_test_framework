import { test as genericTest } from './fixturesGeneric';
import { test as pagesTest } from './fixturesPages';
import { test as accountIdTest } from './fixturesAccountId';
import { mergeTests } from '@playwright/test';
import { generatePayeeData } from '../../src/common/helpers/generatePayeeData';
import { generateValidAmount } from '../../src/common/helpers/generateAmounts';
import { balanceAfterBillPayment, formatBalance } from '../../src/common/helpers/calculateBalanceAfterTransfer';


const base = mergeTests(genericTest, pagesTest, accountIdTest);

export const test = base.extend<{
    billPaymentData : {
        amount : string,
        payeeName : string,
    } }> ({
    billPaymentData : async({
    page, 
    registeredUser, 
    mainAccountId, 
    userHomePage, 
    accountOverviewPage,
    billPayPage,
    }, use) => {
        await userHomePage.clickBillPayButton();

        const payee = generatePayeeData();
        const amount = generateValidAmount();

        await billPayPage.fillPaymentForm(payee, amount, mainAccountId);
        await billPayPage.clickSendPaymentButton();
        await billPayPage.assertBillComletedMessageIsVisible();

        const balanceAfterPayment = balanceAfterBillPayment(amount);
        const formattedAmount = formatBalance(balanceAfterPayment);

        await userHomePage.clickAccountOverviewButton();
        await accountOverviewPage.assertMainAccountHasCorrectAmountAfterTransf(mainAccountId, formattedAmount);

        await use({
            amount,
            payeeName : payee.name
        });
    }
});