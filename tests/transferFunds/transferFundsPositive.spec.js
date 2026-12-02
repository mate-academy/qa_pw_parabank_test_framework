import { test } from '../_fixtures/fixtures';
import { TransferFundsPage } from '../../src/ui/pages/TranserFundsPage';
import { generateValidAmount } from '../../src/common/helpers/generateAmounts';
import { 
    calculateBalanceAfterTransfer,
    calculateMaxAvailableAmountForTransf,
    formatBalance
} from '../../src/common/helpers/calculateBalanceAfterTransfer';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'valid amount',
        amount : generateValidAmount(),
    }, 
    {
        testName : '$0',
        amount : '0.00',
    },
    {
        testName : 'all available funds',
        amount : calculateMaxAvailableAmountForTransf(),
    },
    {
        testName : 'bigger amount that maximum available',
        amount : '1000.00',
    },
];

parameters.forEach(({ testName, amount }) => {
    test.describe('Transfer funds positive', () => {
    test(`Transer ${testName} from existing account to the new one`, async({
    page, 
    userHomePage, 
    mainAccountId,
    newAccountId,
    accountOverviewPage
}) => {

    await allure.severity('blocker');
    
    const transferFundsPage = new TransferFundsPage(page);

    await userHomePage.clickTransferFundsButton();
    await transferFundsPage.selectAccountFromWhichTransferMonet(mainAccountId);
    await transferFundsPage.selectAccountoToWhichMoneyWillBeTransered(newAccountId);
    await transferFundsPage.enterAmount(amount);
    await transferFundsPage.clickTransferButton();
    await transferFundsPage.assertTransferCompleteMessageIsVisible();
    await transferFundsPage.assertMessageHasDetailsAboutTransfer(mainAccountId, amount, newAccountId);
    await userHomePage.clickAccountOverviewButton();

    const expectedBalance = calculateBalanceAfterTransfer(amount);
    const formattedBalance = formatBalance(expectedBalance);
    await page.reload();
    await accountOverviewPage.assertMainAccountHasCorrectAmountAfterTransf(mainAccountId, formattedBalance);

        });
    });
})


