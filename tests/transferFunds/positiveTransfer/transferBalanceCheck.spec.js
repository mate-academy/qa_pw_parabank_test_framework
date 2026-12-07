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

test('Balance check after transfer', async({
  overviewPage,
  transferFundsPage
}) => {
  await overviewPage.open();
  const fromBefore = await overviewPage.getAccountBalance(fromAccount);
  const toBefore = await overviewPage.getAccountBalance(toAccount);
  const totalBefore = await overviewPage.getTotalBalance();

  await transferFundsPage.open();
  await transferFundsPage.selectFromAndToAccount(fromAccount, toAccount);
  await transferFundsPage.fillAmountField(TRANSFER_AMOUNT);
  await transferFundsPage.clickTransferButton();
  
  await transferFundsPage.assertTransferSuccess();
  await overviewPage.open();
  await overviewPage.assertAccountBalance(
  fromAccount,
  priceFormatStr(fromBefore - TRANSFER_AMOUNT),
  );
  await overviewPage.assertAccountBalance(
  toAccount,
  priceFormatStr(toBefore + TRANSFER_AMOUNT),
  );
  await overviewPage.assertTotalBalance(priceFormatStr(totalBefore));
});