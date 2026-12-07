import { expect, testStep } from '../../common/helpers/pwHelpers';

export class AccountDetailsPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.titleAccountDetails = page.getByRole('heading', {
      name: 'Account Details',
    });
    
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async assertTitleIsVisible() {
    await this.step('Title "Account Details" is visible', async () => {
      await expect(this.titleAccountDetails).toBeVisible();
    });
  }

  async assertTransactionSuccess(transactionName, formattedAmount) {
    await this.step(
      `Transaction '${transactionName}' has amount '${formattedAmount}'`,
      async () => {
        const row = this.page
          .getByRole('row')
          .filter({ hasText: transactionName });

        await expect(row).toContainText(formattedAmount);
      },
    );
  }

  async assertAccountType(expectedType) {
    await this.step(`Assert the account type is '${expectedType}'`, 
      async () => {
      await expect(this.page.getByRole('cell', 
        { name: expectedType, exact: true }),)
      .toHaveText(expectedType);
    });
  }

  async assertDebitTransaction(transactionName, formattedAmount) {
    await this.step(
      `Debit '${transactionName}' of '${formattedAmount}' is in the activity`,
      async () => {
        const row = this.page
          .getByRole('row')
          .filter({ hasText: transactionName })
          .filter({ hasText: formattedAmount })
          .first();

        await expect(row.getByRole('cell').nth(2)).toHaveText(formattedAmount);
    });
  }

  async assertCreditTransaction(transactionName, formattedAmount) {
    await this.step(
      `Credit '${transactionName}' of '${formattedAmount}' is in the activity`,
      async () => {
        const row = this.page
          .getByRole('row')
          .filter({ hasText: transactionName })
          .filter({ hasText: formattedAmount })
          .first();

        await expect(row.getByRole('cell').nth(3)).toHaveText(formattedAmount);
    });
  }
  
  async billPaymentLinkClick(value) {
    await this.step(`Click on the link 'Bill payment to ${value}'`, 
      async () => {
      await this.page.getByRole('link', 
        { name: `Bill Payment to ${value}` }).click();
    });
  }
}