import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  REQUIRED_FIELD_MESSAGES,
  PASSWORDS_DID_NOT_MATCH_MESSAGE,
  USERNAME_EXISTS_MESSAGE,
} from '../../../../src/ui/constants/authMessages';
import { registerUser, logOut } from '../../../../src/ui/actions/authActions';
import { generateNewUserData } from '../../../../src/common/testData/generateNewUserData';

// Phone number is optional, so it is not in the list
const requiredFields = Object.keys(REQUIRED_FIELD_MESSAGES);

test.describe('Register with an empty required field', () => {
  requiredFields.forEach(fieldName => {
    test(`Register with empty '${fieldName}' field`, async ({
      user,
      registerPage,
    }) => {
      await allure.severity(allure.Severity.NORMAL);

      const userWithEmptyField = {
        ...user,
        repeatedPassword: user.password,
        [fieldName]: '',
      };

      await registerPage.open();
      await registerPage.submitRegisterForm(userWithEmptyField);

      await registerPage.assertFieldErrorIsVisible(
        fieldName,
        REQUIRED_FIELD_MESSAGES[fieldName],
      );
    });
  });
});

test('Register with not matching passwords', async ({ user, registerPage }) => {
  await allure.severity(allure.Severity.CRITICAL);

  await registerPage.open();
  await registerPage.submitRegisterForm({
    ...user,
    repeatedPassword: `${user.password}x`,
  });

  await registerPage.assertFieldErrorIsVisible(
    'repeatedPassword',
    PASSWORDS_DID_NOT_MATCH_MESSAGE,
  );
});

test('Register with already existing username', async ({
  page,
  user,
  registerPage,
  logger,
}) => {
  await allure.severity(allure.Severity.CRITICAL);

  const secondUser = {
    ...generateNewUserData(logger),
    username: user.username,
  };

  await registerUser(page, user);
  await logOut(page);

  await registerPage.open();
  await registerPage.submitRegisterForm(secondUser);

  await registerPage.assertFieldErrorIsVisible(
    'username',
    USERNAME_EXISTS_MESSAGE,
  );
});
