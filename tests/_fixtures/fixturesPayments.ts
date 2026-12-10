import { test as accountsTest } from './fixturesAccounts';
import { TransferFundsPage } from '../../src/ui/pages/payments/TransferFundsPage';
import { BillPayPage } from '../../src/ui/pages/payments/BillPayPage';
import { FindTransactionsPage } from '../../src/ui/pages/payments/FindTransactionsPage';
import { generatePayeeData } from '../../src/common/testData/generatePayeeData';
import { Payee } from './fixtureTypes';

export const test = accountsTest.extend<{
  transferFundsPage: TransferFundsPage;
  billPayPage: BillPayPage;
  findTransactionsPage: FindTransactionsPage;
  payee: Payee;
}>({
  transferFundsPage: async ({ page }, use) => {
    await use(new TransferFundsPage(page));
  },
  billPayPage: async ({ page }, use) => {
    await use(new BillPayPage(page));
  },
  findTransactionsPage: async ({ page }, use) => {
    await use(new FindTransactionsPage(page));
  },
  payee: async ({ logger }, use) => {
    await use(generatePayeeData(logger));
  },
});
