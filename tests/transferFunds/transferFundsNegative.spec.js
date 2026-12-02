import { test } from '../_fixtures/fixtures';
import { TransferFundsPage } from '../../src/ui/pages/TranserFundsPage';
import * as allure from 'allure-js-commons';

const parameters = [
    { 
        testName : 'empty amount field',
        amount : '',
    },
    {
        testName: 'non-numeric data',
        amount : 'qwe@_zxc',
    },
];

parameters.forEach(({ testName, amount }) => {
    test.describe(`Transfer funds negative`, () => {
        test(`Transer with ${testName} from existing account to the new one`, async({
    page, 
    userHomePage, 
    mainAccountId,
    newAccountId
}) => {
    await allure.severity('critical');

    const transferFundsPage = new TransferFundsPage(page);

    await userHomePage.clickTransferFundsButton();
    await transferFundsPage.selectAccountFromWhichTransferMonet(mainAccountId);
    await transferFundsPage.selectAccountoToWhichMoneyWillBeTransered(newAccountId);
    await transferFundsPage.enterAmount(amount);
    await transferFundsPage.clickTransferButton();
    await transferFundsPage.assertErrorMessageForInvalidAmountInVisible();
        });

    });
})


