import { expect, testStep } from '../../common/helpers/pwHelpers';

export class UserHomePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.welcomeMessage = (username) => page.locator('h1', { hasText : `Welcome ${username}`});
    this.accountOverviewText = page.locator('h1', { hasText : 'Accounts Overview'});
    this.accountOverviewButton = page.locator('a[href="overview.htm"]');
    this.openNewAccountButton = page.locator('a[href="openaccount.htm"]');
    this.transferFundsButton = page.locator('a[href="transfer.htm"]');
    this.billPayButton = page.locator('a[href="billpay.htm"]');
    this.findTransactionsButton = page.locator('a[href="findtrans.htm"]');
    this.updateContactInfoButton = page.locator('a[href="updateprofile.htm"]');
    this.requestLoanButton = page.locator('a[href="requestloan.htm"]');
    this.logOutButton = page.locator('a[href="logout.htm"]');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async assertWelcomeMessageIsVisible(username) {
    await this.step(`Assert that welcome message is visible`, async() => {
      await expect(this.welcomeMessage(username)).toBeVisible();
    });
  }

  async assertWelcomeMessageHasCorrectText(username) {
    await this.step(`Assert that welcome message has correct text`, async() => {
      await expect(this.welcomeMessage(username)).toHaveText(`Welcome ${username}`);
    });
  }

  async assertAccountOverviewIsVisible() {
    await this.step(`Assert that 'Accounts overview' text is visivle`, async() => {
      await expect(this.accountOverviewText).toBeVisible();
    });
  }

  async clickAccountOverviewButton() {
    await this.step(`Click on the 'Account Overwiev' button`, async() => {
      await this.accountOverviewButton.click();
    });
  }

  async clickLogOutButton() {
    await this.step(`Click on the 'Log out' button`, async() => {
      await this.logOutButton.click();
    });
  }

  async clickOpenNewAccount() {
    await this.step(`Click on the 'Open new account' button`, async() => {
      await this.openNewAccountButton.click();
    });
  }

  async clickUpdateContactInfoButton() {
    await this.step(`Click on the 'Update Contact Info' button`, async() => {
      await this.updateContactInfoButton.click();
    });
  }

  async clickTransferFundsButton() {
    await this.step(`Click on the 'Transfer Funds' button`, async() => {
      await this.transferFundsButton.click();
    });
  }

  async clickRequestLoanButton() {
    await this.step(`Click on the 'Request Loan' button`, async () => {
      await this.requestLoanButton.click();
    });
  }

  async clickBillPayButton() {
    await this.step(`Click on the 'Bill Pay' button`, async() => {
      await this.billPayButton.click();
    });
  }

  async clickfindTransactionsButton() {
    await this.step(`Click 'Find Transaction' button`, async() => {
      await this.findTransactionsButton.click();
    });
  }
}
