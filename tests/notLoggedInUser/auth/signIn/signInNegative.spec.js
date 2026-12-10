import * as allure from 'allure-js-commons';
import { test } from '../../../_fixtures/fixtures';
import {
  EMPTY_CREDENTIALS_MESSAGE,
  INVALID_CREDENTIALS_MESSAGE,
} from '../../../../src/ui/constants/authMessages';

// Functions get the registered user and return [username, password]
const testParameters = [
  {
    title: 'wrong password',
    credentials: user => [user.username, `${user.password}x`],
    message: INVALID_CREDENTIALS_MESSAGE,
  },
  {
    title: 'not existing username',
    credentials: user => [`${user.username}x`, user.password],
    message: INVALID_CREDENTIALS_MESSAGE,
  },
  {
    title: 'empty username',
    credentials: user => ['', user.password],
    message: EMPTY_CREDENTIALS_MESSAGE,
  },
  {
    title: 'empty password',
    credentials: user => [user.username, ''],
    message: EMPTY_CREDENTIALS_MESSAGE,
  },
];

test.describe('Sign in negative tests', () => {
  testParameters.forEach(({ title, credentials, message }) => {
    test(`Sign in with ${title}`, async ({
      registeredUser,
      homePage,
      leftMenu,
    }) => {
      await allure.severity(allure.Severity.CRITICAL);

      const [username, password] = credentials(registeredUser);

      await homePage.open();
      await homePage.logIn(username, password);

      await homePage.assertErrorMessageIsVisible(message);
      await leftMenu.assertLogOutLinkIsHidden();
    });
  });
});
