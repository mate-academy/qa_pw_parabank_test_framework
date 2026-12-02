import { test } from '../_fixtures/fixtures';
import * as allure from 'allure-js-commons';

test('Open new account savings', async ({
    mainAccountId,
    userHomePage,
    accountOverviewPage,
    openNewAccountPage,
}) => {
    await allure.severity('critical');
    
    await userHomePage.clickOpenNewAccount();

    await openNewAccountPage.selectSavingsOption();
    await openNewAccountPage.selectAcountId(mainAccountId);
    await openNewAccountPage.clickOpenNewAccountButton();
    await openNewAccountPage.assertAccountIsOpenedMessageIsVisible();

    const newAccountId = await openNewAccountPage.getNewAccountId();

    await openNewAccountPage.assertNewAcountIdHasCorrectValue(newAccountId);

    await userHomePage.clickAccountOverviewButton();

    await accountOverviewPage.assertNewAccountBalanceHasCorrectValue(newAccountId);
    await accountOverviewPage.assertNewAccountAvailableAmountHasCorrectValue(newAccountId);
});