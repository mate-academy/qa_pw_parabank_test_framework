import { expect, testStep } from '../../common/helpers/pwHelpers';
import { UPDATE_PROFILE_FIELD_IDS } from '../constants/updateProfileField';
import { UPDATE_PROFILE_ERROR_IDS } from '../constants/updateProfileErrors';

export class UpdateProfilePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.updateProfileButton = page.getByRole('button', 
      { name: 'Update Profile' });
    this.titleUpdateProfile = page.getByRole('heading', 
      { name: 'Update Profile' });
    this.updateSuccess = page.getByRole('heading', { name: 'Profile Updated' });
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  async open() {
    await this.step(`Open 'Upadate Profile' page`, async () => {
      await this.page.goto('updateprofile.htm');
    });
  } 

  async clickUpdateProfileButton() {
    await this.step('Click the button "Update profile"', async () => {
      await this.updateProfileButton.click();
    });
  }

  updateFieldLocator(fieldName) {
    const id = UPDATE_PROFILE_FIELD_IDS[fieldName];

    if (!id) {
      throw new Error(`Unknown update profile field: '${fieldName}'`);
    }

    return this.page.locator(`[id="${id}"]`);
  }

  async fillField(fieldName, value) {
    await this.step(`Fill the '${fieldName}' field`, async () => {
      await this.updateFieldLocator(fieldName).fill(value);
    });
  }

  async fillUpdateProfileForm(value) {
    await this.step('Fill the update profile form', async () => {
      for (const fieldName of Object.keys(UPDATE_PROFILE_FIELD_IDS)) {
        await this.updateFieldLocator(fieldName).fill(value[fieldName]);
      }
    });
  }

  updateProfileErrorLocator(fieldName) {
    const id = UPDATE_PROFILE_ERROR_IDS[fieldName];

    if (!id) {
      throw new Error(`Unknown update profile field: '${fieldName}'`);
    }

    return this.page.locator(`[id="${id}"]`);
  }

  async assertFieldErrorMessage(fieldName, message) {
    await this.step(
      `Assert the '${fieldName}' field shows the '${message}' error`,
      async () => {
        await expect(this.updateProfileErrorLocator(fieldName))
        .toHaveText(message);
      },
    );
  }  

  async assertTitleUpdateProfileIsVisible() {
    await this.step('Title "Update Profile" is visible', async () => {
      await expect(this.titleUpdateProfile).toBeVisible();
    });
  }

  async assertUpdateProfileSuccess() {
    await this.step('Update Profile success', async () => {
      await expect(this.updateSuccess).toBeVisible();
    });
  }

  async assertUpdateProfileFieldValue(fieldName, value) {
    await this.step(`Ensure that the value of the '${fieldName}' `
      + `field has been saved`, async () => {
        await expect(this.updateFieldLocator(fieldName)).toHaveValue(value);
    });
  }

  async waitForFormLoaded() {
  await this.step('Wait for the profile form to load', async () => {
    await expect(this.updateFieldLocator('firstName')).not.toHaveValue('');
    });
  }
}
