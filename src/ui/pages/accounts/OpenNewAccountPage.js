import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

export class OpenNewAccountPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.accountTypeSelect = page.locator('#type');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.openNewAccountButton = this.rightPanel.getByRole('button', {
      name: 'Open New Account',
    });
    this.result = page.locator('#openAccountResult');
    this.newAccountIdLink = page.locator('#newAccountId');
  }

  async open() {
    await this.step(`Open 'Open New Account' page`, async () => {
      await this.page.goto('openaccount.htm');
    });
  }

  async selectAccountType(accountType) {
    await this.step(`Select the '${accountType}' account type`, async () => {
      await this.accountTypeSelect.selectOption({ label: accountType });
    });
  }

  async selectFromAccount(accountId) {
    await this.step(`Select the '${accountId}' from account`, async () => {
      await this.fromAccountSelect.selectOption(accountId);
    });
  }

  async clickOpenNewAccountButton() {
    await this.step(`Click the 'Open New Account' button`, async () => {
      await this.openNewAccountButton.click();
    });
  }

  async getNewAccountId() {
    return await this.step(`Get the new account number`, async () => {
      await expect(this.newAccountIdLink).not.toBeEmpty();

      return (await this.newAccountIdLink.textContent()).trim();
    });
  }

  async assertAccountOpenedMessageIsVisible(title) {
    await this.step(`Assert the '${title}' message is shown`, async () => {
      await expect(this.result.getByRole('heading')).toHaveText(title);
      await expect(this.newAccountIdLink).toHaveText(/^\d+$/);
    });
  }
}
