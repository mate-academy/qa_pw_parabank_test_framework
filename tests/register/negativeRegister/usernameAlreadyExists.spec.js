import { test } from '../../_fixtures/fixtures';
import { USERNAME_EXISTS } from '../../../src/ui/constants/registerErrorMessages';
import { RegisterPage } from '../../../src/ui/pages/RegisterPage';
import { registerUser } from '../../../src/ui/actions/auth/registerUser';

test.use({ contextsNumber: 2, usersNumber: 2 });

let registerUser1;
let registerUser2;

test.beforeEach(async ({ pages }) => {
  registerUser1 = new RegisterPage(pages[0], 1);
  registerUser2  = new RegisterPage(pages[1], 2);

  await registerUser2.open();
});

test('Username already exist', async ({ users, logger }) => {
  const firstUser = await registerUser(registerUser1, logger, users[0]);

  const secondUser = { ...users[1], username: firstUser.username };

  await registerUser2.fillRegisterForm(secondUser);
  await registerUser2.clickRegisterButton();
  await registerUser2.assertFieldErrorMessage('username', USERNAME_EXISTS);
});
