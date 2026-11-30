import { test } from "../../_fixtures/fixtures";
import {LOGIN_ERROR} from "../../../src/common/testData/errors";

test('Sign in negative', async ({
  homePage,
  user,
}) => {
  await homePage.open();
  await homePage.login(user.username, user.password);
  await homePage.assertErrorMessageHasText(LOGIN_ERROR);
});
 