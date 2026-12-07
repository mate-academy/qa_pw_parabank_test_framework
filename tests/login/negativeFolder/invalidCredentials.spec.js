import { test } from '../../_fixtures/fixtures';
import { faker } from '@faker-js/faker';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

test.beforeEach(async ({ registerPage, loginPage, user, logger }) => {
  await registerUser(registerPage, logger, user);
  
  await loginPage.clickLogOutLink();
});

test('Invalid credentials in the username and password fields', async ({
  loginPage,
  
}) => {
  let wrongUsername = faker.string.alphanumeric(3);
  let wrongPassword = faker.string.alphanumeric(3);

  await loginPage.fillUsernameField(wrongUsername);
  await loginPage.fillPasswordField(wrongPassword);
  await loginPage.clickLoginButton();
  await loginPage.assertLoginFailure();
});

test('Invalid credentials in the username field', async ({
  loginPage,
  user,
}) => {
  let wrongUsername = faker.string.alphanumeric(3);
  
  await loginPage.fillUsernameField(wrongUsername);
  await loginPage.fillPasswordField(user.password);
  await loginPage.clickLoginButton();
  await loginPage.assertLoginFailure();
});

test('Invalid credentials in the password field', async ({
  loginPage,
  user,
}) => {
  let wrongPassword = faker.string.alphanumeric(3);
  
  await loginPage.fillUsernameField(user.username);
  await loginPage.fillPasswordField(wrongPassword);
  await loginPage.clickLoginButton();
  await loginPage.assertLoginFailure();
});
