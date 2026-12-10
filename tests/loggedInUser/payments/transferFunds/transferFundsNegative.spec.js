import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { INTERNAL_ERROR_MESSAGE } from '../../../../src/ui/constants/bankMessages';

// Parabank does not validate the amount on the page:
// the server answers with an error and the transfer is not completed
const testParameters = [
  { title: 'empty amount', amount: '' },
  { title: 'letters in amount', amount: 'abc' },
];

test.describe('Transfer funds with invalid amount', () => {
  testParameters.forEach(({ title, amount }) => {
    test(`Transfer funds with ${title}`, async ({
      firstAccountId,
      secondAccountId,
      transferFundsPage,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      await transferFundsPage.open();
      await transferFundsPage.submitTransferForm(
        amount,
        secondAccountId,
        firstAccountId,
      );

      await transferFundsPage.assertErrorIsVisible(INTERNAL_ERROR_MESSAGE);
    });
  });
});
