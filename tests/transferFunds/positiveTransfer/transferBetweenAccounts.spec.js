import { test } from '../../_fixtures/fixtures';
import { ACCOUNT_TYPES } from '../../../src/ui/constants/accountType';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';

let fromAccount;
let toAccount;

test.beforeEach(async ({ openAccountPage }) => {

  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
  await openAccountPage.selectTypeOfAccount(ACCOUNT_TYPES.checking);
  await openAccountPage.selectFromAccount(fromAccount);
  await openAccountPage.clickNewAccountButton();
  await openAccountPage.assertAccountOpened();
  toAccount = await openAccountPage.getNewAccountNumber();
});

test('Transfer of a valid amount between accounts', async ({
  transferFundsPage,
}) => {
  await transferFundsPage.open();
  await transferFundsPage.selectFromAndToAccount(fromAccount, toAccount);
  await transferFundsPage.fillAmountField(TRANSFER_AMOUNT);
  await transferFundsPage.clickTransferButton();

  await transferFundsPage.assertTransferSuccess();
  await transferFundsPage.assertTransferDetails(
    priceFormatStr(TRANSFER_AMOUNT),
    fromAccount,
    toAccount,
  );
});