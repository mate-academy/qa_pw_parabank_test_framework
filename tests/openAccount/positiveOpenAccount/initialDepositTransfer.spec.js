import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';
import { ACCOUNT_TYPES } from '../../../src/ui/constants/accountType';
import { INITIAL_DEPOSIT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';

test.beforeEach(async ({ registerPage, user, logger }) => {
  await registerUser(registerPage, logger, user);
});

test('Initial deposit is transferred to the new account', async ({
  overviewPage,
  openAccountPage,
  accountDetailsPage,
}) => {
  await openAccountPage.open();
  const fromAccount = await openAccountPage.getFirstFromAccount();

  await overviewPage.open();
  const balanceBefore = await overviewPage.getAccountBalance(fromAccount);

  await openAccountPage.open();
  await openAccountPage.selectTypeOfAccount(ACCOUNT_TYPES.checking);
  await openAccountPage.selectFromAccount(fromAccount);
  await openAccountPage.clickNewAccountButton();
  await openAccountPage.assertAccountOpened();
  const newAccount = await openAccountPage.getNewAccountNumber();

  await overviewPage.open();
  await overviewPage.assertAccountBalance(
    newAccount,
    priceFormatStr(INITIAL_DEPOSIT),
  );
  await overviewPage.assertAccountBalance(
    fromAccount,
    priceFormatStr(balanceBefore - INITIAL_DEPOSIT),
  );

  await overviewPage.clickNumberAccount(newAccount);
  await accountDetailsPage.assertTransactionSuccess(
    'Funds Transfer Received',
    priceFormatStr(INITIAL_DEPOSIT),
  );
});