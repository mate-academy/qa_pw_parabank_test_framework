import { test } from '../../_fixtures/fixtures';
import * as errors from '../../../src/ui/constants/registerErrorMessages';

const testParameters = [
  { field: 'firstName', message: errors.FIRST_NAME_REQUIRED },
  { field: 'lastName', message: errors.LAST_NAME_REQUIRED },
  { field: 'address', message: errors.ADDRESS_REQUIRED },
  { field: 'city', message: errors.CITY_REQUIRED },
  { field: 'state', message: errors.STATE_REQUIRED },
  { field: 'zipCode', message: errors.ZIP_CODE_REQUIRED },
  { field: 'ssn', message: errors.SSN_REQUIRED },
  { field: 'username', message: errors.USERNAME_REQUIRED },
];

testParameters.forEach(({ field, message }) => {
  test(`Register with empty ${field}`, async ({ registerPage, user }) => {
    await registerPage.open();
    await registerPage.fillRegisterForm(user);
    await registerPage.fillField(field, '');
    await registerPage.clickRegisterButton();

    await registerPage.assertFieldErrorMessage(field, message);
  });
});
