import { expect, testStep } from '../../common/helpers/pwHelpers';

export class OpenAccountPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.newAccountButton = page.getByRole('button', 
      { name: 'Open New Account' });
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.typeAccountSelect = page.locator('#type');
    this.titleOpenNewAccount = page.getByRole('heading', 
      { name: 'Open New Account',
      });
    this.titleAccountOpened = page.getByRole('heading', {
        name: 'Account Opened!',
      });
    this.newAccountNumberLink = page.locator('#newAccountId');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Open new account' page`, async () => {
      await this.page.goto('openaccount.htm');
    });
  }

  async clickNewAccountButton() {
    await this.step('Click "Open New Account" button', async () => {
      await this.newAccountButton.click();
    });
  }

  async selectFromAccount(accountNumber) {
    await this.step(
      `Select the '${accountNumber}' account to transfer from`,
      async () => {
        await this.fromAccountSelect.selectOption({
          label: String(accountNumber),
      });
    });
  }

  async selectTypeOfAccount(accountType) {
    await this.step(`Select the '${accountType}' account type`, async () => {
      await this.typeAccountSelect.selectOption({
        label: String(accountType),
      });
    });
  }

  async assertTitleIsVisible() {
    await this.step('Title "Open New Account" is visible', async () => {
      await expect(this.titleOpenNewAccount).toBeVisible();
    });
  }

  async assertAccountOpened() {
    await this.step('Title "Account Opened!" is visible', async () => {
      await expect(this.titleAccountOpened).toBeVisible();
    });
  }

  async getNewAccountNumber() {
    return await this.step('Read the new account number', async () => {
      await expect(this.newAccountNumberLink).toBeVisible();

      return await this.newAccountNumberLink.innerText();
    });
  }

  async getFirstFromAccount() {
    return await this.step('Read the first account to transfer from', 
      async () => {
      const firstOption = this.fromAccountSelect.locator('option').first();

      await firstOption.waitFor({ state: 'attached' });

      return await firstOption.innerText();
    });
  }
}