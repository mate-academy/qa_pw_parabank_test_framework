import { test } from '../../_fixtures/fixtures';
import { ACCOUNT_TYPES } from '../../../src/ui/constants/accountType';
import { TRANSFER_AMOUNT } from '../../../src/ui/constants/sumCount';
import { priceFormatStr } from '../../../src/common/helpers/priceFormatters';
import { TRANSACTION_SENT,
  TRANSACTION_RECEIVED
 } from '../../../src/ui/constants/nameTranscation';

let fromAccount;
let toAccount;

test.beforeEach(async ({  openAccountPage }) => {

  await openAccountPage.open();
  fromAccount = await openAccountPage.getFirstFromAccount();
  await openAccountPage.selectTypeOfAccount(ACCOUNT_TYPES.checking);
  await openAccountPage.selectFromAccount(fromAccount);
  await openAccountPage.clickNewAccountButton();
  await openAccountPage.assertAccountOpened();
  toAccount = await openAccountPage.getNewAccountNumber();
});

test('The transfer appears in the history of both accounts', async ({
  transferFundsPage,
  overviewPage,
  accountDetailsPage
}) => {
  await transferFundsPage.open();
  await transferFundsPage.selectFromAndToAccount(fromAccount, toAccount);
  await transferFundsPage.fillAmountField(TRANSFER_AMOUNT);
  await transferFundsPage.clickTransferButton();

  await transferFundsPage.assertTransferSuccess();

  await overviewPage.open();
  await overviewPage.clickNumberAccount(fromAccount);
  
  await accountDetailsPage.assertDebitTransaction(
  TRANSACTION_SENT,
  priceFormatStr(TRANSFER_AMOUNT),
  );

  await overviewPage.open();
  await overviewPage.clickNumberAccount(toAccount);

  await accountDetailsPage.assertCreditTransaction(
  TRANSACTION_RECEIVED,
  priceFormatStr(TRANSFER_AMOUNT),
  );
});