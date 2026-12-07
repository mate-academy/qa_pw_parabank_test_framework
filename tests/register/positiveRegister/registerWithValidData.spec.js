import { test } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

test('Register with valid data', async ({
  registerPage,
  user,
  logger
}) => {
  await registerUser(registerPage, logger, user);

  await registerPage.assertRegisterSuccess();
});
