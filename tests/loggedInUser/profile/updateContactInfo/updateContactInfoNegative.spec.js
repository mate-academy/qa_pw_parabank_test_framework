import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import { REQUIRED_FIELD_MESSAGES } from '../../../../src/ui/constants/authMessages';

// Phone number is optional, so it is not in the list
const requiredFields = [
  'firstName',
  'lastName',
  'street',
  'city',
  'state',
  'zipCode',
];

test.describe('Update contact info with an empty required field', () => {
  requiredFields.forEach(fieldName => {
    test(`Update contact info with empty '${fieldName}' field`, async ({
      loggedInUser,
      updateContactInfoPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await updateContactInfoPage.open();
      await updateContactInfoPage.assertFieldHasValue(
        'firstName',
        loggedInUser.firstName,
      );
      await updateContactInfoPage.submitUpdateProfileForm({ [fieldName]: '' });

      await updateContactInfoPage.assertFieldErrorIsVisible(
        fieldName,
        REQUIRED_FIELD_MESSAGES[fieldName],
      );
    });
  });
});
