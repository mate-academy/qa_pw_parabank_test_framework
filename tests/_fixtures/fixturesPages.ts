import { test as base } from '@playwright/test';
import { AccountsOverviewPage } from '../../src/ui/pages/internalPages/AccountsOverviewPage';
import { OpenNewAccountPage } from '../../src/ui/pages/internalPages/OpenNewAccountPage';
import { BillPayPage } from '../../src/ui/pages/internalPages/BillPayPage';
import { FindTransactionsPage } from '../../src/ui/pages/internalPages/FindTransactionsPage';
import { RequestLoanPage } from '../../src/ui/pages/internalPages/RequestLoanPage';
import { TransferFundsPage } from '../../src/ui/pages/internalPages/TransferFundsPage';
import { UpdateProfilePage } from '../../src/ui/pages/internalPages/UpdateProfilePage';

export const test = base.extend<{
  accountsOverviewPage: AccountsOverviewPage;
  openNewAccountPage: OpenNewAccountPage;
  billPayPage: BillPayPage;
  findTransactionsPage: FindTransactionsPage;
  requestLoanPage: RequestLoanPage;
  transferFundsPage: TransferFundsPage;
  updateProfilePage: UpdateProfilePage;
}>({
  accountsOverviewPage: async ({ page }, use) => {
    const accountsOverviewPage = new AccountsOverviewPage(page);

    await use(accountsOverviewPage);
  },
  openNewAccountPage: async ({ page }, use) => {
    const openNewAccountPage = new OpenNewAccountPage(page);

    await use(openNewAccountPage);
  },
  billPayPage: async ({ page }, use) => {
    const billPayPage = new BillPayPage(page);

    await use(billPayPage);
  },
  findTransactionsPage: async ({ page }, use) => {
    const findTransactionsPage = new FindTransactionsPage(page);

    await use(findTransactionsPage);
  },
  requestLoanPage: async ({ page }, use) => {
    const requestLoanPage = new RequestLoanPage(page);

    await use(requestLoanPage);
  },
  transferFundsPage: async ({ page }, use) => {
    const transferFundsPage = new TransferFundsPage(page);

    await use(transferFundsPage);
  },
  updateProfilePage: async ({ page }, use) => {
    const updateProfilePage = new UpdateProfilePage(page);

    await use(updateProfilePage);
  },
}); 