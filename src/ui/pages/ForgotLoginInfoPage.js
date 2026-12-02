import { expect, testStep } from '../../common/helpers/pwHelpers';
import { LOGIN_INFO_LOCATED_SUCCESSFULLY } from '../constants/forgotLoginInfo';


export class ForgotLoginInfoPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.firstNameField = page.locator('input[name="firstName"]');
        this.lastNameField = page.locator('input[name="lastName"]');
        this.addressField = page.locator('input[name="address.street"]');
        this.cityField = page.locator('input[name="address.city"]');
        this.stateField = page.locator('input[name="address.state"]');
        this.zipCodeField = page.locator('input[name="address.zipCode"]');
        this.ssnField = page.locator('input[name="ssn"]');
        this.findMyLoginInfo = page.getByText('Find My Login Info');
        this.loginInfoLocatedMessage = page.locator('p', { hasText : LOGIN_INFO_LOCATED_SUCCESSFULLY});
        this.errorMessages = (message) => page.getByText(message);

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

  async fillSsnField(ssn) {
    await this.step(`Fill 'SSN' field`, async() =>{
      await this.ssnField.fill(ssn);
    });
  }

  async clickFindMyLoginInfo() {
    await this.step(`Click on the 'Find my lofin info' button`, async() => {
        await this.findMyLoginInfo.click();
    });
  }

  async fillFogotLoginInfoForm(user) {
    await this.step(`Fill 'Forgot Login Info' form`, async() => {
        await this.fillFirstNameField(user.firstName);
        await this.fillLastNameField(user.lastName);
        await this.fillAddressField(user.address);
        await this.fillCityField(user.city);
        await this.fillStateField(user.state);
        await this.fillZipCodeFiled(user.zipCode);
        await this.fillSsnField(user.ssn);
        await this.clickFindMyLoginInfo();
    });
  }

  async assertLoginInformationLocatedSuccessfully() {
    await this.step(`Assert that 'Login info was located successfully' mwssage is visible`, async() => {
        await expect(this.loginInfoLocatedMessage).toBeVisible();
    });
  }

  async assertErrorMessageIsVisible(message) {
    await this.step(`Assert that error message is visible`, async() => {
      await expect(this.errorMessages(message)).toBeVisible();
    });
  }
}