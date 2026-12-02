import { expect, testStep } from '../../common/helpers/pwHelpers';
import { EMPTY_USERNAME_OR_PASSWORD } from '../constants/authErrorMessages';

export class MainPage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.usernameField = page.locator('input[name="username"]');
    this.passwordField = page.locator('input[name="password"]');
    this.logInButton = page.locator('input[type="submit"][value="Log In"]');
    this.forgotLoginInfo = page.locator('a[href="lookup.htm"]');
    this.registerLink = page.getByRole('link', { name : 'Register'});
    this.emptyUsernameOrPasswordMessage = page.locator('.error', { hasText : EMPTY_USERNAME_OR_PASSWORD});


  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async openParabankSite() {
    await this.step(`Open Parabank website`, async() => {
      await this.page.goto('/')
    });
  }

  async openRegisterPage() {
    await this.step(`Open 'Register' page`, async() => {
      await this.registerLink.click();
    });
  }

  async fillUsernameField(username) {
    await this.step(`Fill username filed`, async() => {
      await this.usernameField.fill(username);
    });
  }

  async fillPasswordField(password) {
    await this.step(`Fill password field`, async() => {
      await this.passwordField.fill(password);
    });
  }

  async clickLogInButton() {
    await this.step(`Click on the 'Log in' button`, async() => {
      await this.logInButton.click();
    });
  }

  async assertUsernameOrPasswordErrorIsVisible() {
    await this.step(`Assert that 'Please enter a username and password.' message is visible`, async() => {
      await expect(this.emptyUsernameOrPasswordMessage).toBeVisible();
    });
  }

  async clickForgotLoginInfoLink() {
    await this.step(`Click on the 'Forgot login info?' link`, async() => {
      await this.forgotLoginInfo.click();
    });
  }

  async assertUsernameFieldIsVisible() {
    await this.step(`Assert that 'Username' field is visible`, async() => {
      await expect(this.usernameField).toBeVisible();
    });
  }

   async assertPasswordFieldIsVisible() {
    await this.step(`Assert that 'Password' field is visible`, async() => {
      await expect(this.passwordField).toBeVisible();
    });
  }

  async assertLogInButtonIsVisible() {
    await this.step(`Assert that 'Log In' button is visible`, async() => {
      await expect(this.logInButton).toBeVisible();
    });
  }

  async assertLoginFormIsVisible() {
    await this.step(`Assert that 'Log In' from is visible`, async() => {
      await this.assertUsernameFieldIsVisible();
      await this.assertPasswordFieldIsVisible();
      await this.assertLogInButtonIsVisible();
    });
  }
}
