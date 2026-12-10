import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  REQUIRED_FIELD_MESSAGES,
  CUSTOMER_NOT_FOUND_MESSAGE,
} from '../../../../src/ui/constants/authMessages';

const lookupFields = [
  'firstName',
  'lastName',
  'street',
  'city',
  'state',
  'zipCode',
  'ssn',
];

test.describe('Find login info with an empty required field', () => {
  lookupFields.forEach(fieldName => {
    test(`Find login info with empty '${fieldName}' field`, async ({
      user,
      forgotLoginInfoPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      await forgotLoginInfoPage.open();
      await forgotLoginInfoPage.submitLookupForm({ ...user, [fieldName]: '' });

      await forgotLoginInfoPage.assertFieldErrorIsVisible(
        fieldName,
        REQUIRED_FIELD_MESSAGES[fieldName],
      );
    });
  });
});

test('Find login info with not registered customer data', async ({
  user,
  forgotLoginInfoPage,
}) => {
  await allure.severity(allure.Severity.CRITICAL);

  await forgotLoginInfoPage.open();
  await forgotLoginInfoPage.submitLookupForm(user);

  await forgotLoginInfoPage.assertErrorMessageIsVisible(
    CUSTOMER_NOT_FOUND_MESSAGE,
  );
});
