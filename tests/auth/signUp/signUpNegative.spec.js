import { test } from "../../_fixtures/fixtures";
import { 
  EMPTY_FIRST_NAME_ERROR,
  EMPTY_LAST_NAME_ERROR,
  EMPTY_STREET_ERROR,
  EMPTY_CITY_ERROR,
  EMPTY_STATE_ERROR,
  EMPTY_ZIPCODE_ERROR,
  EMPTY_SSN_ERROR,
  EMPTY_USERNAME_ERROR,
  EMPTY_PASSWORD_ERROR,
  EMPTY_REPEAT_PASSWORD_ERROR
} from "../../../src/common/testData/errors";

test('Negative sign up', async ({
  homePage,
  registerPage,
}) => {
  await homePage.open();
  await homePage.clickRegisterLink();
  await registerPage.assertPageHeaderIsVisible();
  await registerPage.clickRegisterButton();

  await registerPage.assertCustomerErrorIsVisible(
    'firstName', EMPTY_FIRST_NAME_ERROR);
  await registerPage.assertCustomerErrorIsVisible(
    'lastName', EMPTY_LAST_NAME_ERROR);
  await registerPage.assertCustomerAdressErrorIsVisible(
    'street', EMPTY_STREET_ERROR);
  await registerPage.assertCustomerAdressErrorIsVisible(
    'city', EMPTY_CITY_ERROR);
  await registerPage.assertCustomerAdressErrorIsVisible(
    'state', EMPTY_STATE_ERROR);
  await registerPage.assertCustomerAdressErrorIsVisible(
    'zipCode', EMPTY_ZIPCODE_ERROR);
  await registerPage.assertCustomerErrorIsVisible('ssn', EMPTY_SSN_ERROR);
  await registerPage.assertCustomerErrorIsVisible(
    'username', EMPTY_USERNAME_ERROR);
  await registerPage.assertCustomerErrorIsVisible(
    'password', EMPTY_PASSWORD_ERROR);
  await registerPage.assertRepeatPasswordErrorIsVisible(
    EMPTY_REPEAT_PASSWORD_ERROR);
}); 
