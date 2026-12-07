import { test } from '../../_fixtures/fixtures';
import { INVALID_AMOUNT } from '../../../src/ui/constants/invalidData';
import { INVALID_AMOUNT_MESSAGE } from '../../../src/ui/constants/findTransactionErrorMessages';

const testParameters = [
  { amount: INVALID_AMOUNT.emptyField, title: 'empty amount' },
  { amount: INVALID_AMOUNT.letters, title: 'letters in amount' },
  { amount: INVALID_AMOUNT.specialCharacters, title: 'special characters' },
]

testParameters.forEach(({ amount, title }) => {
  test(`Find transaction by date range with ${title}`, async ({
  findTransactionPage
}) => {
    await findTransactionPage.open();
    await findTransactionPage.fillFindTransactionByAmountField(amount);
    await findTransactionPage.clickFindTransactionByAmountButton();
    await findTransactionPage.assertInvalidTransaction(
      INVALID_AMOUNT_MESSAGE,
    );
  });
});
