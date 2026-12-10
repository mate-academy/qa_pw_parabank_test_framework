import { expect } from '../../common/helpers/pwHelpers';
import { BasePage } from '../pages/BasePage';

export class LeftMenu extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.leftPanel = page.locator('#leftPanel');
    this.welcomeText = this.leftPanel.locator('.smallText');
    this.logOutLink = this.leftPanel.getByRole('link', { name: 'Log Out' });
  }

  menuLink(name) {
    return this.leftPanel.getByRole('link', { name, exact: true });
  }

  async clickMenuLink(name) {
    await this.step(`Click the '${name}' menu link`, async () => {
      await this.menuLink(name).click();
    });
  }

  async clickLogOutLink() {
    await this.step(`Click the 'Log Out' link`, async () => {
      await this.logOutLink.click();
    });
  }

  async assertWelcomeTextIsVisible(firstName, lastName) {
    await this.step(`Assert the welcome text is visible`, async () => {
      await expect(this.welcomeText).toHaveText(
        `Welcome ${firstName} ${lastName}`,
      );
    });
  }

  async assertLogOutLinkIsVisible() {
    await this.step(`Assert the 'Log Out' link is visible`, async () => {
      await expect(this.logOutLink).toBeVisible();
    });
  }

  async assertLogOutLinkIsHidden() {
    await this.step(`Assert the 'Log Out' link is hidden`, async () => {
      await expect(this.logOutLink).toBeHidden();
    });
  }
}
