import { test as setup } from '../../_fixtures/fixtures';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

const authFile = 'playwright/.auth/user.json';

setup('Register a shared user', async ({
  registerPage,
  user,
  logger,
  page,
}) => {
  await registerUser(registerPage, logger, user);
  await page.context().storageState({ path: authFile });
});