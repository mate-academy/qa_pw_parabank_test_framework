import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class OpenNewAccountPage extends InternalBasePage{
  #pageHeader;
  #openNewAccButton;
  #openAccountResultText;
  #openedAccLink;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Open New Account'});
    this.accountCombobox = this.page.locator('#fromAccountId');
    this.#openNewAccButton = 
      this.page.getByRole('button', {name: 'Open New Account'});
    this.#openAccountResultText = this.page.getByRole(
      'heading', {name: 'Account Opened!'});
    this.#openedAccLink = this.page.locator('p').
      filter({hasText: 'Your new account number:'}).getByRole('link');
  }

  async clickOpenNewAccButton() {
    await this.step(`Click "Open new Account" button`, async () => {
      await this.#openNewAccButton.click();
    });
  }

  async clickNewAccLink() {
    await this.step(`Click new account number link`, async () => {
      await this.#openedAccLink.click();
    });
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Open New Account" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertAccountOpened() {
    await this.step(`Assert "Account Opened" text is visible`, async () => {
      await expect(this.#openAccountResultText).toBeVisible();
    });
  }

  async assertAccountComboboxHasValue() {
    await this.step(`Assert account Combobox has value`, async () => {
      await expect(this.accountCombobox).toHaveValue(/\S+/);
    });
  }
}
