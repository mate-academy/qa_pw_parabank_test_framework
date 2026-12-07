import { test } from '../../_fixtures/fixtures';
import { PASSWORDS_DID_NOT_MATCH } from '../../../src/ui/constants/registerErrorMessages';

test.beforeEach(async ({ registerPage }) => {
  await registerPage.open();
});

test('Password do not match', async ({
  registerPage,
  user,
}) => {
  await registerPage.fillRegisterForm(user);
  await registerPage.fillField('confirmPassword', 'qwerty111');
  await registerPage.clickRegisterButton();
  await registerPage.assertFieldErrorMessage('confirmPassword', 
    PASSWORDS_DID_NOT_MATCH);
});
