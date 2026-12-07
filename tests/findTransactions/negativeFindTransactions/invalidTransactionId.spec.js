import { test } from '../../_fixtures/fixtures';
import { INVALID_AMOUNT } from '../../../src/ui/constants/invalidData';
import { INVALID_TRANSACTION_ID } from '../../../src/ui/constants/findTransactionErrorMessages';

const testParameters = [
  { amount: INVALID_AMOUNT.emptyField, title: 'empty amount' },
  { amount: INVALID_AMOUNT.letters, title: 'letters in amount' },
  { amount: INVALID_AMOUNT.specialCharacters, title: 'special characters' },
]

testParameters.forEach(({ amount, title }) => {
  test(`Find transaction by id with ${title}`, async ({
  findTransactionPage
}) => {
    await findTransactionPage.open();
    await findTransactionPage.fillFindTransactionByIdField(amount);
    await findTransactionPage.clickFindTransactionByIdButton();
    await findTransactionPage.assertInvalidTransaction(
      INVALID_TRANSACTION_ID,
    );
  });
});
