import { expect } from '../../common/helpers/pwHelpers';
import { BasePage } from './BasePage';

export class HomePage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.loginPanel = page.locator('#loginPanel');
    this.usernameField = this.loginPanel.locator('input[name="username"]');
    this.passwordField = this.loginPanel.locator('input[name="password"]');
    this.logInButton = this.loginPanel.getByRole('button', { name: 'Log In' });
    this.forgotLoginInfoLink = this.loginPanel.getByRole('link', {
      name: 'Forgot login info?',
    });
    this.errorMessage = this.rightPanel.locator('p.error');
  }

  async open() {
    await this.step(`Open 'Home' page`, async () => {
      await this.page.goto('index.htm');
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

  async clickLogInButton() {
    await this.step(`Click the 'Log In' button`, async () => {
      await this.logInButton.click();
    });
  }

  async clickForgotLoginInfoLink() {
    await this.step(`Click the 'Forgot login info?' link`, async () => {
      await this.forgotLoginInfoLink.click();
    });
  }

  async logIn(username, password) {
    await this.step(`Log in with username and password`, async () => {
      await this.fillUsernameField(username);
      await this.fillPasswordField(password);
      await this.clickLogInButton();
    });
  }

  async assertLoginPanelIsVisible() {
    await this.step(`Assert the login panel is visible`, async () => {
      await expect(this.logInButton).toBeVisible();
    });
  }

  async assertErrorMessageIsVisible(message) {
    await this.step(`Assert the '${message}' error is shown`, async () => {
      await expect(this.errorMessage).toHaveText(message);
    });
  }
}
