import { test } from '../../_fixtures/fixtures';
import { INVALID_AMOUNT } from '../../../src/ui/constants/invalidData';

const testParameters = [
  { amount: INVALID_AMOUNT.emptyField, title: 'empty amount' },
  { amount: INVALID_AMOUNT.letters, title: 'letters in amount' },
  { amount: INVALID_AMOUNT.specialCharacters, title: 'special characters' },
]

testParameters.forEach(({ amount, title }) => {
  test(`Transfer with ${title}`, async ({
    transferFundsPage
  }) => {
    await transferFundsPage.open();
    await transferFundsPage.fillAmountField(amount);
    await transferFundsPage.clickTransferButton();
    await transferFundsPage.assertTransferFailed();  
  });
});
