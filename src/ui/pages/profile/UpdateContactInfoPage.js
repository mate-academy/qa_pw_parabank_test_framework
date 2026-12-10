import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

const FIELD_IDS = {
  firstName: 'customer.firstName',
  lastName: 'customer.lastName',
  street: 'customer.address.street',
  city: 'customer.address.city',
  state: 'customer.address.state',
  zipCode: 'customer.address.zipCode',
  phoneNumber: 'customer.phoneNumber',
};

const ERROR_IDS = {
  firstName: 'firstName-error',
  lastName: 'lastName-error',
  street: 'street-error',
  city: 'city-error',
  state: 'state-error',
  zipCode: 'zipCode-error',
};

export class UpdateContactInfoPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.updateProfileButton = this.rightPanel.getByRole('button', {
      name: 'Update Profile',
    });
    this.result = page.locator('#updateProfileResult');
  }

  field(fieldName) {
    return this.fieldById(FIELD_IDS[fieldName]);
  }

  fieldError(fieldName) {
    return this.page.locator(`#${ERROR_IDS[fieldName]}`);
  }

  async open() {
    await this.step(`Open 'Update Profile' page`, async () => {
      await this.page.goto('updateprofile.htm');
    });
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.field(fieldName).fill(value);
    });
  }

  async clickUpdateProfileButton() {
    await this.step(`Click the 'Update Profile' button`, async () => {
      await this.updateProfileButton.click();
    });
  }

  // `changes` contains only the fields to change, e.g. { city: 'Paris' }
  async submitUpdateProfileForm(changes) {
    await this.step(`Submit the 'Update Profile' form`, async () => {
      for (const [fieldName, value] of Object.entries(changes)) {
        await this.fillField(fieldName, value);
      }

      await this.clickUpdateProfileButton();
    });
  }

  // The form is filled with the customer data after the page loads
  async assertFieldHasValue(fieldName, value) {
    await this.step(`Assert the '${fieldName}' field value`, async () => {
      await expect(this.field(fieldName)).toHaveValue(value);
    });
  }

  async assertProfileUpdatedIsVisible(title) {
    await this.step(`Assert the '${title}' message is shown`, async () => {
      await expect(this.result.getByRole('heading')).toHaveText(title);
    });
  }

  async assertFieldErrorIsVisible(fieldName, message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.fieldError(fieldName)).toBeVisible();
      await expect(this.fieldError(fieldName)).toHaveText(message);
      await expect(this.result).toBeHidden();
    });
  }
}
