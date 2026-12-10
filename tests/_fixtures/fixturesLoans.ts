import { test as accountsTest } from './fixturesAccounts';
import { RequestLoanPage } from '../../src/ui/pages/loans/RequestLoanPage';

export const test = accountsTest.extend<{
  requestLoanPage: RequestLoanPage;
}>({
  requestLoanPage: async ({ page }, use) => {
    await use(new RequestLoanPage(page));
  },
});
