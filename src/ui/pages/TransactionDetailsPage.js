import { expect, testStep } from '../../common/helpers/pwHelpers';

export class TransactionDetailsPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async getTransactionId() {
  return await this.step('Read the transaction ID', async () => {
    const transactionIdCell = this.page
      .getByRole('row', { name: /Transaction ID:/i })
      .getByRole('cell')
      .nth(1);

    await expect(transactionIdCell).toBeVisible();
    const text = (await transactionIdCell.innerText()).trim();

    return text;
    });
  }

  async getDate() {
    return await this.step('Read the transaction date', async () => {
      const dateTransaction = this.page
      .getByRole('row', { name: /Date:/i })
      .getByRole('cell')
      .nth(1);

    await expect(dateTransaction).toBeVisible();
    const date = (await dateTransaction.innerText()).trim();

    return date;
    });
  }
}