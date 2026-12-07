import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

test.beforeEach(async ({ registerPage, loginPage, user, logger }) => {
  await registerUser(registerPage, logger, user);
  await loginPage.clickLogOutLink();
});

test('The username and password fields are empty', async ({ 
  loginPage,
}) => {
  await loginPage.clickLoginButton();
  await loginPage.assertEmptyFields();
});

test('The username field is empty', async ({ 
  loginPage,
  user,
}) => {
  await loginPage.fillPasswordField(user.password);
  await loginPage.clickLoginButton();
  await loginPage.assertEmptyFields();
});

test('The password field is empty', async ({ 
  loginPage,
  user,
}) => {
  await loginPage.fillUsernameField(user.username);
  await loginPage.clickLoginButton();
  await loginPage.assertEmptyFields();
});
