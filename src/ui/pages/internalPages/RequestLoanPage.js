import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class RequestLoanPage extends InternalBasePage{
  #pageHeader;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Apply for a Loan'});
    this.loanAnountField = this.page.locator('#amount');
    this.downPaymentField = this.page.locator('#downPayment');
    this.applyLoanButton = this.page.getByRole('button', {name: 'Apply Now'});
    this.loanStatus = this.page.getByRole('row').filter({hasText: 'Status:'});
    this.openedAccLink = this.page.locator('p').
      filter({hasText: 'Your new account number:'}).getByRole('link');
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Apply for a Loan" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertLoanStatusIsApproved() {
    await this.step(`Assert loan status is approved`, async () => {
      await expect(this.loanStatus).toContainText('Approved');
    });
  }

  async fillAmountField(amount) {
    await this.step(`Fill loan amount field`, async () => {
      await this.loanAnountField.fill(amount);
    });
  }

  async fillDownPaymentField(amount) {
    await this.step(`Fill down payment field`, async () => {
      await this.downPaymentField.fill(amount);
    });
  }

  async clickApplyLoanButton() {
    await this.step(`Click apply loan button`, async () => {
      await this.applyLoanButton.click();
    });
  }

  async clickNewAccLink() {
    await this.step(`Click new account number link`, async () => {
      await this.openedAccLink.click();
    });
  }
}
