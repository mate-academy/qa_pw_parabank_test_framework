import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { ACCOUNT_TYPES } from '../../../src/ui/constants/accountType';

const testParameters = [
  { accountType: ACCOUNT_TYPES.checking },
  { accountType: ACCOUNT_TYPES.saving },
];

test.beforeEach(async ({ registerPage, user, logger }) => {
  await registerUser(registerPage, logger, user);
});

testParameters.forEach(({ accountType }) => {
  test(`Account opening by type "${accountType}"`, async ({
    openAccountPage,
    overviewPage,
    accountDetailsPage,
  }) => {
    await openAccountPage.open();
    await openAccountPage.assertTitleIsVisible();
    await openAccountPage.selectTypeOfAccount(accountType);

    const fromAccount = await openAccountPage.getFirstFromAccount();

    await openAccountPage.selectFromAccount(fromAccount);
    await openAccountPage.clickNewAccountButton();
    await openAccountPage.assertAccountOpened();

    const newAccount = await openAccountPage.getNewAccountNumber();

    await overviewPage.open();
    await overviewPage.clickNumberAccount(newAccount);

    await accountDetailsPage.assertTitleIsVisible();
    await accountDetailsPage.assertAccountType(accountType);
  });
});