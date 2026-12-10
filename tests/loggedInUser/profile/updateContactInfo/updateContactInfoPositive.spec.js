import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { PROFILE_UPDATED_TITLE } from '../../../../src/ui/constants/bankMessages';
import { generateNewUserData } from '../../../../src/common/testData/generateNewUserData';

const fieldGroups = [
  { title: 'name', fields: ['firstName', 'lastName'] },
  { title: 'address', fields: ['street', 'city', 'state', 'zipCode'] },
  { title: 'phone number', fields: ['phoneNumber'] },
];

test.describe('Update contact info', () => {
  fieldGroups.forEach(({ title, fields }) => {
    test(`Update ${title} in contact info`, async ({
      loggedInUser,
      updateContactInfoPage,
      logger,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      const newData = generateNewUserData(logger);
      const changes = Object.fromEntries(
        fields.map(fieldName => [fieldName, newData[fieldName]]),
      );

      await updateContactInfoPage.open();
      await updateContactInfoPage.assertFieldHasValue(
        'firstName',
        loggedInUser.firstName,
      );
      await updateContactInfoPage.submitUpdateProfileForm(changes);
      await updateContactInfoPage.assertProfileUpdatedIsVisible(
        PROFILE_UPDATED_TITLE,
      );

      await updateContactInfoPage.open();
      for (const [fieldName, value] of Object.entries(changes)) {
        await updateContactInfoPage.assertFieldHasValue(fieldName, value);
      }
    });
  });
});
