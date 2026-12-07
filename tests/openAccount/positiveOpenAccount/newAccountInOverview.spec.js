import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { ACCOUNT_TYPES } from '../../../src/ui/constants/accountType';

test.beforeEach(async ({ registerPage, user, logger }) => {
  await registerUser(registerPage, logger, user);
});

test('New account is visible in overview', async ({
  overviewPage,
  openAccountPage
}) => {
  await overviewPage.open();
  const accountsBefore = await overviewPage.getAccountsCount();


  await openAccountPage.open();
  await openAccountPage.assertTitleIsVisible();
  await openAccountPage.selectTypeOfAccount(ACCOUNT_TYPES.checking);
  
  const fromAccount = await openAccountPage.getFirstFromAccount();
  
  await openAccountPage.selectFromAccount(fromAccount);
  await openAccountPage.clickNewAccountButton();

  await overviewPage.open();
  await overviewPage.assertAccountsCount(accountsBefore + 1);
});
