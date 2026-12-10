import { testStep } from '../../common/helpers/pwHelpers';
import { AccountsOverviewPage } from '../pages/accounts/AccountsOverviewPage';
import { AccountActivityPage } from '../pages/accounts/AccountActivityPage';
import { OpenNewAccountPage } from '../pages/accounts/OpenNewAccountPage';
import { TransferFundsPage } from '../pages/payments/TransferFundsPage';
import {
  ACCOUNT_OPENED_TITLE,
  TRANSFER_COMPLETE_TITLE,
} from '../constants/bankMessages';
import { formatCurrency } from '../../common/helpers/formatters';

export async function getFirstAccountId(page, userId = 0) {
  return await testStep(
    `Get the first account number`,
    async () => {
      const accountsOverviewPage = new AccountsOverviewPage(page, userId);

      await accountsOverviewPage.open();

      return await accountsOverviewPage.getFirstAccountId();
    },
    userId,
  );
}

export async function openNewAccount(
  page,
  accountType,
  fromAccountId,
  userId = 0,
) {
  return await testStep(
    `Open a new ${accountType} account`,
    async () => {
      const openNewAccountPage = new OpenNewAccountPage(page, userId);

      await openNewAccountPage.open();
      await openNewAccountPage.selectAccountType(accountType);
      await openNewAccountPage.selectFromAccount(fromAccountId);
      await openNewAccountPage.clickOpenNewAccountButton();
      await openNewAccountPage.assertAccountOpenedMessageIsVisible(
        ACCOUNT_OPENED_TITLE,
      );

      return await openNewAccountPage.getNewAccountId();
    },
    userId,
  );
}

export async function transferFunds(
  page,
  amount,
  fromAccountId,
  toAccountId,
  userId = 0,
) {
  await testStep(
    `Transfer ${amount} between accounts`,
    async () => {
      const transferFundsPage = new TransferFundsPage(page, userId);

      await transferFundsPage.open();
      await transferFundsPage.submitTransferForm(
        String(amount),
        fromAccountId,
        toAccountId,
      );
      await transferFundsPage.assertTransferCompleteIsVisible(
        TRANSFER_COMPLETE_TITLE,
        formatCurrency(amount),
        fromAccountId,
        toAccountId,
      );
    },
    userId,
  );
}

export async function getLatestTransaction(page, accountId, userId = 0) {
  return await testStep(
    `Get the latest transaction of the account`,
    async () => {
      const accountActivityPage = new AccountActivityPage(page, userId);

      await accountActivityPage.open(accountId);

      return await accountActivityPage.getLatestTransaction();
    },
    userId,
  );
}
