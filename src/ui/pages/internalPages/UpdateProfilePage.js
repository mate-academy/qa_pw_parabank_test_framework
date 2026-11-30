import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class UpdateProfilePage extends InternalBasePage{
  #pageHeader;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Update Profile'});
    this.profileUpdatedHeader = this.page.getByRole(
      'heading', {name: 'Profile Updated'});
    this.firstNameField = this.page.locator(`[id="customer\\.firstName"]`);
    this.updateProfileButton = this.page.getByRole(
      'button', {name: 'Update Profile'});
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Update Profile" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async fillFirstNameField(name) {
    await this.step(`Fill "first name" field`, async () => {
      await this.firstNameField.fill(name);
    });
  }

  async clickUpdateProfileButton() {
    await this.step(`Click "Update profile" button`, async () => {
      await this.updateProfileButton.click();
    });
  }

  async assertProfileUpdated() {
    await this.step(`Assert "Profile Updated" is visible`, async () => {
      await expect(this.profileUpdatedHeader).toBeVisible();
    });
  }

  async assertFirstNameFieldHaveValue(name) {
    await this.step(`Assert First name field is ${name}`, async () => {
      await expect(this.firstNameField).toHaveValue(name);
    });
  }
}
