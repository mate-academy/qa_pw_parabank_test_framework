import { test } from '../../_fixtures/fixtures';
import { UPDATE_PROFILE_FIELD_IDS } from '../../../src/ui/constants/updateProfileField';
import { generateNewUserData } from '../../../src/common/testData/generateNewUserData';

test('Updated profile data is saved', async ({
  updateProfilePage,
  logger,
}) => {
  const newProfileData = generateNewUserData(logger);

  await updateProfilePage.open();
  await updateProfilePage.waitForFormLoaded();
  await updateProfilePage.fillUpdateProfileForm(newProfileData);
  await updateProfilePage.clickUpdateProfileButton();
  await updateProfilePage.assertUpdateProfileSuccess();

  await updateProfilePage.open();

  for (const fieldName of Object.keys(UPDATE_PROFILE_FIELD_IDS)) {
    await updateProfilePage.assertUpdateProfileFieldValue(
      fieldName,
      newProfileData[fieldName],
    );
  }
});
