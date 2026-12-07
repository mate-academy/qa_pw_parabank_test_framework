import { expect, testStep } from '../../common/helpers/pwHelpers';
import { REGISTER_FIELD_IDS } from '../constants/registerField';

export class RegisterPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.registerButton = page.getByRole('button', { name: 'Register' });
    this.textSuccessRegister = page.getByText('Your account was created');
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Register' page`, async () => {
      await this.page.goto('register.htm');
    });
  }

  async clickRegisterButton() {
    await this.step(`Click the 'register' button`, async () => {
      await this.registerButton.click();
    });
  }

  registerFieldLocator(fieldName) {
    const id = REGISTER_FIELD_IDS[fieldName];

    if (!id) {
      throw new Error(`Unknown register field: '${fieldName}'`);
    }

    return this.page.locator(`[id="${id}"]`);
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.registerFieldLocator(fieldName).fill(value);
    });
  }

  async fillRegisterForm(user) {
    await this.step('Fill the register form', async () => {
      const data = { ...user, confirmPassword: user.password };

      for (const fieldName of Object.keys(REGISTER_FIELD_IDS)) {
        await this.registerFieldLocator(fieldName).fill(data[fieldName]);
      }
    });
  }

  async assertRegisterSuccess() {
    await this.step(`The text 'Your account was created successfully. 
      You are now logged in.' is visible`, async () => {
        await expect(this.textSuccessRegister).toBeVisible();
    });
  }

  registerFieldErrorLocator(fieldName) {
  const id = REGISTER_FIELD_IDS[fieldName];

  if (!id) {
    throw new Error(`Unknown register field: '${fieldName}'`);
    }

  return this.page.locator(`[id="${id}.errors"]`);
  }

  async assertFieldErrorMessage(fieldName, message) {
    await this.step(
      `Assert the '${fieldName}' field shows the '${message}' error`,
      async () => {
        await expect(this.registerFieldErrorLocator(fieldName))
        .toHaveText(message);
    });
  }

  async waitForRegisterResult() {
  return await this.step('Wait for the register result', async () => {
    const usernameError = this.registerFieldErrorLocator('username');

    await this.textSuccessRegister.or(usernameError).waitFor();

    return (await this.textSuccessRegister.isVisible())
      ? 'success'
      : 'usernameTaken';
  });
}
}
