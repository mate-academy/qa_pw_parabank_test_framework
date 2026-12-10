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
  ssn: 'customer.ssn',
  username: 'customer.username',
  password: 'customer.password',
  repeatedPassword: 'repeatedPassword',
};

export class RegisterPage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.registerButton = this.rightPanel.getByRole('button', {
      name: 'Register',
    });
  }

  field(fieldName) {
    return this.fieldById(FIELD_IDS[fieldName]);
  }

  fieldError(fieldName) {
    return this.fieldById(`${FIELD_IDS[fieldName]}.errors`);
  }

  async open() {
    await this.step(`Open 'Register' page`, async () => {
      await this.page.goto('register.htm');
    });
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.field(fieldName).fill(value);
    });
  }

  async clickRegisterButton() {
    await this.step(`Click the 'Register' button`, async () => {
      await this.registerButton.click();
    });
  }

  // `user` can contain only some fields, the others stay empty.
  // 'Confirm' is filled with `user.repeatedPassword` or `user.password`
  async submitRegisterForm(user) {
    await this.step(`Submit the 'Register' form`, async () => {
      const formData = {
        ...user,
        repeatedPassword: user.repeatedPassword ?? user.password,
      };

      for (const fieldName of Object.keys(FIELD_IDS)) {
        await this.fillField(fieldName, formData[fieldName] ?? '');
      }

      await this.clickRegisterButton();
    });
  }

  async assertWelcomeMessageIsVisible(username, message) {
    await this.step(`Assert the welcome message is visible`, async () => {
      await expect(this.pageTitle).toHaveText(`Welcome ${username}`);
      await expect(this.rightPanel).toContainText(message);
    });
  }

  async assertFieldErrorIsVisible(fieldName, message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.fieldError(fieldName)).toHaveText(message);
    });
  }
}
