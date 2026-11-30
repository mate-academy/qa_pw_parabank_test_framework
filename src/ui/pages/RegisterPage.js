import { expect } from '../../common/helpers/pwHelpers';
import { BasePage } from './BasePage';

export class RegisterPage extends BasePage{
  constructor(page, userId = 0) {
    super(page, userId);
    this.pageHeader = this.page.getByRole(
      'heading', {name: 'Signing up is easy!'});
    this.confirmPasswordField = page.locator('#repeatedPassword');
    this.confirmPasswordError = page.locator('[id="repeatedPassword.errors"]');
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.welcomeText = page.getByRole('heading', { name: /Welcome/ });
    this.loginUsername = page.locator('input[name="username"]');
    this.loginPassword = page.locator('input[name="password"]');
    this.loginButton = page.getByRole('button', { name: 'Log In' });
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Update Profile" is visible`, async () => {
      await expect(this.pageHeader).toBeVisible();
    });
  }

  customerInputField(locator) {
    const path = `[id="customer\\.${locator}"]`;
    return this.page.locator(path)
  }

  customerAddressInputField(locator) {
    const path = `[id="customer\\.address\\.${locator}"]`;
    return this.page.locator(path)
  }

  customerError(locator) {
    const path = `[id="customer.${locator}.errors"]`;
    return this.page.locator(path)
  }

  customerAddressError(locator) {
    const path = `[id="customer.address.${locator}.errors"]`;
    return this.page.locator(path)
  }

  async clickRegisterButton() {
    await this.step(`Click register Button`, async () => {
      await this.registerButton.click();
    });
  }

  async fillCustomerField(locator, firstName) {
    await this.step(`fill ${locator} Field`, async () => {
      await this.customerInputField(locator).click();
      await this.customerInputField(locator).type(firstName, { delay: 50 });
    });
  }

  async fillCustomerAddressField(locator, firstName) {
    await this.step(`fill address ${locator} Field`, async () => {
      await this.customerAddressInputField(locator).click();
      await this.customerAddressInputField(locator).
        type(firstName, { delay: 50 });
    });
  }

  async fillConfirmPasswordFieldField(firstName) {
    await this.step(`fill confirm Password Field`, async () => {
      await this.confirmPasswordField.click();
      await this.confirmPasswordField.type(firstName, { delay: 50 });
    });
  }

  async assertCustomerErrorIsVisible(locator, errorText) {
    await this.step(`Assert ${locator} error is visible`, async () => {
      await expect(this.customerError(locator)).toHaveText(errorText);
    });
  }

  async assertCustomerAdressErrorIsVisible(locator, errorText) {
    await this.step(`Assert address ${locator} error is visible`, async () => {
      await expect(this.customerAddressError(locator)).toHaveText(errorText);
    });
  }

  async assertRepeatPasswordErrorIsVisible(errorText) {
    await this.step(`Assert repeat password error is visible`, async () => {
      await expect(this.confirmPasswordError).toHaveText(errorText);
    });
  }

  async assertWelcomePageHasUsername(username) {
    await this.step(`Assert Welcome Page Has ${username}`, async () => {
      await expect(this.welcomeText).toHaveText(username);
    });
  }

  async registerNewUser(user) {
    await this.step(`Register new user`, async () => {
      await this.fillCustomerField('firstName', user.firstName);
      await this.fillCustomerField('lastName', user.lastName);
      await this.fillCustomerAddressField('street', user.street);
      await this.fillCustomerAddressField('city', user.city);
      await this.fillCustomerAddressField('state', user.state);
      await this.fillCustomerAddressField('zipCode', user.zipCode);
      await this.fillCustomerField(
        'phoneNumber', user.phoneNumber.toString());
      await this.fillCustomerField('ssn', user.ssn.toString());

      await this.fillCustomerField('username', user.username);
      await this.fillCustomerField('password', user.password);
      await this.fillConfirmPasswordFieldField(user.password);

      await this.clickRegisterButton();
      await this.assertWelcomePageHasUsername(user.username);
    });
  }
}