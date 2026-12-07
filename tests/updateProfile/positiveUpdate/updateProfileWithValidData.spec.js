import { test } from '../../_fixtures/fixtures';
import { generateNewUserData } from '../../../src/common/testData/generateNewUserData';

test('Update your profile by providing correct details', async ({
  updateProfilePage,
  logger
}) => {
  await updateProfilePage.open();
  const updateProfile = await generateNewUserData(logger);
  await updateProfilePage.waitForFormLoaded();
  await updateProfilePage.fillUpdateProfileForm(updateProfile);
  await updateProfilePage.clickUpdateProfileButton();
  await updateProfilePage.assertUpdateProfileSuccess();
});
