import { BaseComponent } from './BaseComponent';

export class InternalNavigation extends BaseComponent {
  #openNewAccLink;
  #accOverviewLink;
  #transferFundsLink;
  #billPayLink;
  #findTransactionsLink;
  #updateInfoLink;
  #requestLoanLink;
  #logOutLink;

  constructor(page, userId = 0) {
    super(page, userId);
    this.#openNewAccLink = this.page.getByRole(
      'link', {name: 'Open New Account', exact: true });
    this.#accOverviewLink = this.page.getByRole(
      'link', {name: 'Accounts Overview', exact: true });
    this.#transferFundsLink = this.page.getByRole(
      'link', {name: 'Transfer Funds', exact: true });
    this.#billPayLink = this.page.getByRole(
      'link', {name: 'Bill Pay', exact: true });
    this.#findTransactionsLink = this.page.getByRole(
      'link', {name: 'Find Transactions', exact: true });
    this.#updateInfoLink = this.page.getByRole(
      'link', {name: 'Update Contact Info', exact: true });
    this.#requestLoanLink = this.page.getByRole(
      'link', {name: 'Request Loan', exact: true }); 
    this.#logOutLink = this.page.getByRole(
      'link', {name: 'Log Out', exact: true }); 
  }

  async clickOpenNewAccLink() {
    await this.step(`Click open New Account Link`, async () => {
      await this.#openNewAccLink.click();
    });
  }

  async clickAccOverviewLink() {
    await this.step(`Click account Overview Link`, async () => {
      await this.#accOverviewLink.click();
    });
  }

  async clickTransferFundsLink() {
    await this.step(`Click transfer Funds Link`, async () => {
      await this.#transferFundsLink.click();
    });
  }

  async clickBillPayLink() {
    await this.step(`Click bill Pay Link`, async () => {
      await this.#billPayLink.click();
    });
  }

  async clickFindTransactionsLink() {
    await this.step(`Click find Transactions Link`, async () => {
      await this.#findTransactionsLink.click();
    });
  }

  async clickUpdateInfoLink() {
    await this.step(`Click Update Contact Info Link`, async () => {
      await this.#updateInfoLink.click();
    });
  }

  async clickRequestLoanLink() {
    await this.step(`Click request Loan Link`, async () => {
      await this.#requestLoanLink.click();
    });
  }

  async clickLogOutLink() {
    await this.step(`Click log Out Link`, async () => {
      await this.#logOutLink.click();
    });
  }
}