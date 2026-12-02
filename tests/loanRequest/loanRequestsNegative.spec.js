import { test } from '../_fixtures/fixtures';
import { MINIMUM_AMOUNT } from '../../src/ui/constants/amounts';
import { generateLoanAmount } from '../../src/common/helpers/generateAmounts';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'empty loan amount',
        loanAmount : '',
        downAmount : MINIMUM_AMOUNT,
    },
    {
        testName : 'empty down amount',
        loanAmount : generateLoanAmount(),
        downAmount : '',
    },
    {
        testName : 'non-numeric loan amount',
        loanAmount : 'fgh_!!',
        downAmount : MINIMUM_AMOUNT,
    },
    {
        testName : 'non-numeric down amount',
        loanAmount : generateLoanAmount(),
        downAmount : 'bnmfjg&&*',
    }
];

parameters.forEach(({ testName, loanAmount, downAmount}) => {
    test.describe('Loan Requests negative', () => {
        test(`Request loan with ${testName}`, async ({ 
        page, 
        registeredUser, 
        userHomePage, 
        mainAccountId, 
        accountOverviewPage,
        requestLoanPage
     }) => {
        await allure.severity('normal');
        await userHomePage.clickRequestLoanButton();
        await requestLoanPage.fillLoanAmountField(loanAmount);
        await requestLoanPage.fillDownPaymentFiled(downAmount);
        await requestLoanPage.selectAccountFrom(mainAccountId);
        await requestLoanPage.clickApplyNowButton();
        await requestLoanPage.assertErrorForInvalidLoanRequestHasCorrectText();
        });
    });
})
