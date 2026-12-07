import { expect, testStep } from '../../common/helpers/pwHelpers';

export class LoginPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.loginButton = page.getByRole('button', { name: 'Log In' });
    this.usernameField = page.locator('input[name="username"]');
    this.passwordField = page.locator('input[name="password"]');
    this.errorMessage = page.getByText('The username and password');
    this.emptyFieldMessage = page.getByText('Please enter a username and');
    this.invalidCredentialsMessage = page.getByText('An internal error has');
    this.logOutLink = page.getByRole('link', { name: 'Log Out' });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Login' page`, async () => {
      await this.page.goto('index.htm');
    });
  }

  async clickLoginButton() {
    await this.step(`Click the 'Log In' button`, async () => {
      await this.loginButton.click();
    });
  }

  async clickLogOutLink() {
    await this.step(`Click the 'Log Out' link`, async () => {
      await this.logOutLink.click();
    });
  } 

  async fillUsernameField(username) {
    await this.step(`Fill the 'Username' field`, async () => {
      await this.usernameField.fill(username);
    });
  }

  async fillPasswordField(password) {
    await this.step(`Fill the 'Password' field`, async () => {
      await this.passwordField.fill(password);
    });
  }

  async assertLoginSuccess() {
    await this.step(`the inscription 'Accounts Overview' is visible`, 
      async () => {
        await expect(this.page.getByRole('heading', 
          { name: 'Accounts Overview' })).toBeVisible();
    });
  }

  async assertLoginFailure() {
    await this.step(`the inscription` + 
      `'The username and password could not be verified' is visible`, 
      async () => {
        await expect(this.errorMessage).toBeVisible();
    });
  }

  async assertEmptyFields() {
    await this.step(`the inscription` + 
      `'Please enter a username and password.' is visible`, 
      async () => {
        await expect(this.emptyFieldMessage).toBeVisible();
    });
  }

  async assertInvalidCredentials() {
    await this.step(`the inscription` + 
      `'An internal error has occurred and has been logged.' is visible`, 
    async () => {
      await expect(this.invalidCredentialsMessage).toBeVisible();
    })
  }
}