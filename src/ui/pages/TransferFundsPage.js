import { expect, testStep } from '../../common/helpers/pwHelpers';
import { INTERNAL_ERROR_MESSAGE } from '../constants/errorMessages';

export class TransferFundsPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.transferFundsLink = page.getByRole('link', { name: 'Transfer Funds' });
    this.amountField = page.locator('#amount');
    this.transferButton = page.getByRole('button', { name: 'Transfer' });
    this.resultAmount = page.locator('#amountResult');
    this.resultFromAccount = page.locator('#fromAccountIdResult');
    this.resultToAccount = page.locator('#toAccountIdResult');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.toAccountSelect = page.locator('#toAccountId');
    this.titleTransferComplete = page.getByRole('heading', 
      { name: 'Transfer Complete!' });
    this.failedTransfer = page.getByRole('heading', { name: 'Error!' });
    this.internalErrorMessage = page.getByText(INTERNAL_ERROR_MESSAGE);
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Transfer' page`, async () => {
      await this.page.goto('transfer.htm');
    });
  }

  async fillAmountField(value) {
    await this.step(`Fill the amount ${value} field`, async () => {
      await this.amountField.fill(String(value));
    });
  }

  async clickTransferButton() {
    await this.step('Click "Transfer" button', async () => {
      await this.transferButton.click();
    });
  }
    
  async selectFromAndToAccount(fromAccountNumber, toAccountNumber) {
    await this.step(
      `Select the '${fromAccountNumber}' account to transfer from `
      + `and select the '${toAccountNumber}' to account`,
      async () => {
        await this.fromAccountSelect.selectOption({
          label: String(fromAccountNumber),
      });

      await this.toAccountSelect.selectOption({
        label: String(toAccountNumber),
      });
    });
  }

  async assertTransferSuccess() {
    await this.step('The "Transfer Complete!" message is visible', async () => {
      await expect(this.titleTransferComplete).toBeVisible();
    });
  }

  async assertTransferFailed() {
    await this.step('The "Error" message is visible', async () => {
      await expect(this.failedTransfer).toBeVisible();
      await expect(this.internalErrorMessage).toBeVisible();
    });
  }

  async assertTransferDetails(amountStr, fromAccount, toAccount) {
    await this.step(
    `Assert the transfer of '${amountStr}' from `
    + `'${fromAccount}' to '${toAccount}'`,
      async () => {
        await expect(this.resultAmount).toHaveText(amountStr);
        await expect(this.resultFromAccount).toHaveText(String(fromAccount));
        await expect(this.resultToAccount).toHaveText(String(toAccount));
    });
  }
}
