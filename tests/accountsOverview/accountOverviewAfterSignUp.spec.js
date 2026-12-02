import { test } from '../_fixtures/fixtures';
import * as allure from 'allure-js-commons';

test('Account overview after sign up', async ({
    mainAccountId,
    accountOverviewPage
}) => {
    await allure.severity('critical');
    await accountOverviewPage.assertAccountBalanceHasCorrectValue(mainAccountId);
    await accountOverviewPage.assertAvailableAmountHasCorrectValue(mainAccountId);
    await accountOverviewPage.assertTotalHasCorrectAmount();
});