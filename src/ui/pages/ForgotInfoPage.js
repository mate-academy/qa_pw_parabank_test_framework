import { expect } from '../../common/helpers/pwHelpers';
import { BasePage } from './BasePage';

export class ForgotInfoPage extends BasePage{
  constructor(page, userId = 0) {
    super(page, userId);
    this.pageHeading = page.getByRole('heading', { name: 'Customer Lookup' });
    this.findButton = page.getByRole('button', { name: 'Find My Login Info' });
    this.loginInfoText = this.page.locator('p').filter({hasText: 'Username'});
    this.errorText = this.page.getByRole('heading', { name: 'Error!' });
  }

  customerInputField(locator) {
    const path = `[id="${locator}"]`;
    return this.page.locator(path)
  }

  customerAddressInputField(locator) {
    const path = `[id="address\\.${locator}"]`;
    return this.page.locator(path)
  }

  async fillCustomerField(locator, firstName) {
    await this.step(`fill ${locator} Field`, async () => {
      await this.customerInputField(locator).click();
      //await this.page.waitForTimeout(50);
      await this.customerInputField(locator).type(firstName, { delay: 50 });
    });
  }

  async fillCustomerAddressField(locator, firstName) {
    await this.step(`fill address ${locator} Field`, async () => {
      await this.customerAddressInputField(locator).click();
      //await this.page.waitForTimeout(50);
      await this.customerAddressInputField(locator).
        type(firstName, { delay: 50 });
    });
  }

  async clickFindLoginInfo() {
    await this.step(`click find login info button`, async () => {
      await this.findButton.click();
    });
  }

  async assertPageHeadingIsVisible() {
    await this.step(`Assert 'Customer Lookup' is visible`, async () => {
      await expect(this.pageHeading).toBeVisible();
    });
  }

  async assertErrorHeadingIsVisible() {
    await this.step(`Assert 'Customer Lookup' is visible`, async () => {
      await expect(this.errorText).toBeVisible();
    });
  }

  async assertLoginInfoTextContainInfo(info) {
    await this.step(`Assert login Info Text contain ${info}`, async () => {
      await expect(this.loginInfoText).toContainText(info);
    });
  }
}
