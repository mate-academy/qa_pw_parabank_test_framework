import { expect } from '../../common/helpers/pwHelpers';
import { BasePage } from './BasePage';

export class HomePage extends BasePage{
  constructor(page, userId = 0) {
    super(page, userId);
    this.registerLink = this.page.getByRole('link', {name: 'Register'});
    this.forgotInfoLink = 
      this.page.getByRole('link', {name: 'Forgot login info?'});
    this.loginUsername = this.page.locator('input[name="username"]');
    this.loginPassword = this.page.locator('input[name="password"]');
    this.loginButton = this.page.getByRole('button', { name: 'Log In' });
    this.errorMessage = this.page.locator('.error');
  }

  async open() {
    await this.step(`Open home page`, async() => {
      await this.page.goto('');
    });
  }

  async login(username, password) {
    await this.step(`Login user`, async() => {
      await this.loginUsername.fill(username);
      await this.loginPassword.fill(password);
      await this.loginButton.click();
    });
  }

  async assertLoginButtonIsVisible() {
    await this.step(`Assert login button is visible`, async () => {
      await expect(this.loginButton).toBeVisible();
    });
  }

  async assertErrorMessageHasText(message) {
    await this.step(`Assert error message has text`, async () => {
      await expect(this.errorMessage).toHaveText(message);
    });
  }

  async clickForgotLoginInfoLink() {
    await this.step(`Click Forgot Login Info Link`, async () => {
      await this.forgotInfoLink.click();
    });
  }

  async clickRegisterLink() {
    await this.step(`Click Register link`, async () => {
      await this.registerLink.click();
    });
  }
}
