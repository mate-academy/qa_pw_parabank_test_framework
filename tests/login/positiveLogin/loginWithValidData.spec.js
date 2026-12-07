import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

test.beforeEach(async ({ registerPage, loginPage, user, logger }) => {
  await registerUser(registerPage, logger, user);

  await loginPage.clickLogOutLink();
});

test('Login with valid data', async ({
  loginPage,
  user,
}) => {
  await loginPage.fillUsernameField(user.username);
  await loginPage.fillPasswordField(user.password);
  await loginPage.clickLoginButton();
  await loginPage.assertLoginSuccess();
});