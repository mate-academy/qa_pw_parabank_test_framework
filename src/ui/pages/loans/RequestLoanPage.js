import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

export class RequestLoanPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.amountField = page.locator('#amount');
    this.downPaymentField = page.locator('#downPayment');
    this.fromAccountSelect = page.locator('#fromAccountId');
    this.applyNowButton = this.rightPanel.getByRole('button', {
      name: 'Apply Now',
    });
    this.loanStatus = page.locator('#loanStatus');
    this.approvedMessage = page.locator('#loanRequestApproved');
    this.deniedMessage = page.locator('#loanRequestDenied');
    this.newAccountIdLink = page.locator('#newAccountId');
  }

  async open() {
    await this.step(`Open 'Request Loan' page`, async () => {
      await this.page.goto('requestloan.htm');
    });
  }

  async fillAmountField(amount) {
    await this.step(`Fill the 'Loan Amount' field`, async () => {
      await this.amountField.fill(amount);
    });
  }

  async fillDownPaymentField(downPayment) {
    await this.step(`Fill the 'Down Payment' field`, async () => {
      await this.downPaymentField.fill(downPayment);
    });
  }

  async selectFromAccount(accountId) {
    await this.step(`Select the '${accountId}' from account`, async () => {
      await this.fromAccountSelect.selectOption(accountId);
    });
  }

  async clickApplyNowButton() {
    await this.step(`Click the 'Apply Now' button`, async () => {
      await this.applyNowButton.click();
    });
  }

  async submitLoanForm(amount, downPayment, fromAccountId) {
    await this.step(`Submit the 'Apply for a Loan' form`, async () => {
      await this.fillAmountField(amount);
      await this.fillDownPaymentField(downPayment);
      await this.selectFromAccount(fromAccountId);
      await this.clickApplyNowButton();
    });
  }

  async assertLoanApproved(status, message) {
    await this.step(`Assert the loan is '${status}'`, async () => {
      await expect(this.loanStatus).toHaveText(status);
      await expect(this.approvedMessage).toBeVisible();
      await expect(this.approvedMessage).toContainText(message);
      await expect(this.newAccountIdLink).toHaveText(/^\d+$/);
    });
  }

  async assertLoanDenied(status, message) {
    await this.step(`Assert the loan is '${status}'`, async () => {
      await expect(this.loanStatus).toHaveText(status);
      await expect(this.deniedMessage).toBeVisible();
      await expect(this.deniedMessage).toHaveText(message);
      await expect(this.approvedMessage).toBeHidden();
    });
  }
}
