import { test } from '../_fixtures/fixtures';
import { generateLoanAmount } from '../../src/common/helpers/generateAmounts';
import { MINIMUM_AMOUNT } from '../../src/ui/constants/amounts';
import { 
    balanceAfterDownPayment,
    formatBalance
} from '../../src/common/helpers/calculateBalanceAfterTransfer';
import * as allure from 'allure-js-commons';

test(`Request loan positive`, async ({ 
    page, 
    registeredUser, 
    userHomePage, 
    mainAccountId, 
    accountOverviewPage,
    requestLoanPage }) => {
    
    await allure.severity('blocker');
    const loanAmount = generateLoanAmount();
    const downAmount = MINIMUM_AMOUNT.replace('$', '');

    await userHomePage.clickRequestLoanButton();
    await requestLoanPage.fillLoanAmountField(loanAmount);
    await requestLoanPage.fillDownPaymentFiled(downAmount);
    await requestLoanPage.selectAccountFrom(mainAccountId);
    await requestLoanPage.clickApplyNowButton();
    await requestLoanPage.assertLoanRequestApprovedMessageIsVisible();
    await requestLoanPage.assertLoanAccountIdIsVisible();
    const loanAccountId = await requestLoanPage.getLoanAccountId();
    const balanceAfterLoan  = balanceAfterDownPayment(downAmount);
    const formattedBalanceAfterLoan = formatBalance(balanceAfterLoan);
    const formattedBalanceLoan = formatBalance(loanAmount);
    await userHomePage.clickAccountOverviewButton();
    await page.reload();
    await accountOverviewPage.assertMainAccountHasCorrectAmountAfterTransf(mainAccountId, formattedBalanceAfterLoan);
    await accountOverviewPage.assertNewAccountHasCorrectAmountAfterLoan(loanAccountId, formattedBalanceLoan);

})