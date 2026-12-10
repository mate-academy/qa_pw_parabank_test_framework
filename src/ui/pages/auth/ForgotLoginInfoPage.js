import { expect } from '../../../common/helpers/pwHelpers';
import { BasePage } from '../BasePage';

const FIELD_IDS = {
  firstName: 'firstName',
  lastName: 'lastName',
  street: 'address.street',
  city: 'address.city',
  state: 'address.state',
  zipCode: 'address.zipCode',
  ssn: 'ssn',
};

export class ForgotLoginInfoPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.findLoginInfoButton = this.rightPanel.getByRole('button', {
      name: 'Find My Login Info',
    });
    this.errorMessage = this.rightPanel.locator('p.error');
  }

  field(fieldName) {
    return this.fieldById(FIELD_IDS[fieldName]);
  }

  fieldError(fieldName) {
    return this.fieldById(`${FIELD_IDS[fieldName]}.errors`);
  }

  async open() {
    await this.step(`Open 'Customer Lookup' page`, async () => {
      await this.page.goto('lookup.htm');
    });
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.field(fieldName).fill(value);
    });
  }

  async clickFindLoginInfoButton() {
    await this.step(`Click the 'Find My Login Info' button`, async () => {
      await this.findLoginInfoButton.click();
    });
  }

  // `customer` can contain only some fields, the others stay empty
  async submitLookupForm(customer) {
    await this.step(`Submit the 'Customer Lookup' form`, async () => {
      for (const fieldName of Object.keys(FIELD_IDS)) {
        await this.fillField(fieldName, customer[fieldName] ?? '');
      }

      await this.clickFindLoginInfoButton();
    });
  }

  async assertLoginInfoIsVisible(username, password, message) {
    await this.step(`Assert the login info is shown`, async () => {
      await expect(this.rightPanel).toContainText(message);
      await expect(this.rightPanel).toContainText(`Username: ${username}`);
      await expect(this.rightPanel).toContainText(`Password: ${password}`);
    });
  }

  async assertFieldErrorIsVisible(fieldName, message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.fieldError(fieldName)).toHaveText(message);
    });
  }

  async assertErrorMessageIsVisible(message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.errorMessage).toHaveText(message);
    });
  }
}
