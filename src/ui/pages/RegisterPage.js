import { expect, testStep } from '../../common/helpers/pwHelpers';

export class RegisterPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.firstNameField = page.locator('input[name="customer.firstName"]');
    this.lastNameField = page.locator('input[name="customer.lastName"]');
    this.addressField = page.locator('input[name="customer.address.street"]');
    this.cityField = page.locator('input[name="customer.address.city"]');
    this.stateField = page.locator('input[name="customer.address.state"]');
    this.zipCodeField = page.locator('input[name="customer.address.zipCode"]');
    this.phoneField = page.locator('input[name="customer.phoneNumber"]');
    this.ssnField = page.locator('input[name="customer.ssn"]');
    this.usernameField = page.locator('input[name="customer.username"]');
    this.passwordField = page.locator('input[name="customer.password"]');
    this.confirmPassword = page.locator('input[name="repeatedPassword"]');
    this.registerButton = page.getByRole('button', { name : 'Register'});
    this.errorMessage = (errorMessage) =>
    page.locator('.error', { hasText : errorMessage});
    this.usernameAlreadyExistsMessage = this.page.locator('#customer\\.username\\.errors');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async fillFirstNameField(firstName) {
    await this.step(`Fill 'First Name' field`, async() => {
      await this.firstNameField.fill(firstName);
    });
  }

  async fillLastNameField(lastName) {
    await this.step(`Fill 'Last Name' field`, async() => {
      await this.lastNameField.fill(lastName);
    });
  }

  async fillAddressField(address){
    await this.step(`Fill 'Address' field`, async()=> {
      await this.addressField.fill(address);
    });
  }

  async fillCityField(city) {
    await this.step(`Fill 'City' field`, async() => {
      await this.cityField.fill(city);
    });
  }

  async fillStateField(state) {
    await this.step(`Fill 'State' field`, async() => {
      await this.stateField.fill(state);
    });
  }

  async fillZipCodeFiled(zipCode){
    await this.step(`Fill 'Zip Code' field`, async() => {
      await this.zipCodeField.fill(zipCode);
    });
  }

  async fillPhoneField(phone){
    await this.step(`Fill 'Phone' field`, async() => {
      await this.phoneField.fill(phone);
    });
  }

  async fillSsnField(ssn) {
    await this.step(`Fill 'SSN' field`, async() =>{
      await this.ssnField.fill(ssn);
    });
  }

  async fillUsernameField(username) {
    await this.step(`Fill 'Username' filed`, async() => {
      await this.usernameField.fill(username);
    });
  }

  async fillPasswordField(password) {
    await this.step(`Fill 'Password' field`, async() => {
      await this.passwordField.fill(password);
    });
  }

  async fillConfirmField(confirmPassword){
    await this.step(`Fill 'Confirm' field`, async() =>{
      await this.confirmPassword.fill(confirmPassword);
    });
  }

  async clickRegisterButton() {
    await this.step(`Click on the 'Register' button`, async() => {
      await this.registerButton.click();
    });
  }

  async submitRegistrationForm(user) {
    await this.step(`Submit the registration form`, async() => {
      await this.fillFirstNameField(user.firstName);
      await this.fillLastNameField(user.lastName);
      await this.fillAddressField(user.address);
      await this.fillCityField(user.city);
      await this.fillStateField(user.state);
      await this.fillZipCodeFiled(user.zipCode);
      await this.fillSsnField(user.ssn);
      await this.fillPhoneField(user.phone);
      await this.fillUsernameField(user.username);
      await this.fillPasswordField(user.password);
      await this.fillConfirmField(user.confirmPassword ?? user.password);
      await this.clickRegisterButton();
    });
  }

  async assertErrorMessageIsVisible(errorMessage) {
    await this.step(`Assert error message is visible`, async() => {
      await expect(this.errorMessage(errorMessage)).toBeVisible();
    })
  }

  async isUsernameAlreadyExists() {
    return await this.usernameAlreadyExistsMessage.isVisible();
}
}
