import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

export class TransferFundsPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.amountField = page.locator('#amount');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.toAccountSelect = page.locator('#toAccountId');
    this.transferButton = this.rightPanel.getByRole('button', {
      name: 'Transfer',
    });
    this.result = page.locator('#showResult');
    this.amountResult = page.locator('#amountResult');
    this.fromAccountResult = page.locator('#fromAccountIdResult');
    this.toAccountResult = page.locator('#toAccountIdResult');
    this.error = page.locator('#showError');
  }

  async open() {
    await this.step(`Open 'Transfer Funds' page`, async () => {
      await this.page.goto('transfer.htm');
    });
  }

  async fillAmountField(amount) {
    await this.step(`Fill the 'Amount' field`, async () => {
      await this.amountField.fill(amount);
    });
  }

  async selectFromAccount(accountId) {
    await this.step(`Select the '${accountId}' from account`, async () => {
      await this.fromAccountSelect.selectOption(accountId);
    });
  }

  async selectToAccount(accountId) {
    await this.step(`Select the '${accountId}' to account`, async () => {
      await this.toAccountSelect.selectOption(accountId);
    });
  }

  async clickTransferButton() {
    await this.step(`Click the 'Transfer' button`, async () => {
      await this.transferButton.click();
    });
  }

  async submitTransferForm(amount, fromAccountId, toAccountId) {
    await this.step(`Submit the 'Transfer Funds' form`, async () => {
      await this.fillAmountField(amount);
      await this.selectFromAccount(fromAccountId);
      await this.selectToAccount(toAccountId);
      await this.clickTransferButton();
    });
  }

  async assertTransferCompleteIsVisible(title, amount, fromId, toId) {
    await this.step(`Assert the '${title}' message is shown`, async () => {
      await expect(this.result.getByRole('heading')).toHaveText(title);
      await expect(this.amountResult).toHaveText(amount);
      await expect(this.fromAccountResult).toHaveText(fromId);
      await expect(this.toAccountResult).toHaveText(toId);
    });
  }

  async assertErrorIsVisible(message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.error).toBeVisible();
      await expect(this.error).toContainText(message);
      await expect(this.result).toBeHidden();
    });
  }
}
