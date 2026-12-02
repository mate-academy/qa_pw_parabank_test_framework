import { test } from '../_fixtures/fixtures';
import { 
    EMPTY_FIRSTNAME_MESSAGE,
    EMPTY_LASTNAME_MESSAGE,
    EMPTY_ADDRESS_MESSAGE,
    EMPTY_CITY_MESSAGE,
    EMPTY_STATE_MESSAGE,
    EMPTY_ZIPCODE_MESSAGE
 } from '../../src/ui/constants/authErrorMessages';

import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'first name',
        newValue : '',
        method : 'fillFirstNameField',
        errorLocator: 'firstNameError',
        message : EMPTY_FIRSTNAME_MESSAGE,
    },
    {
        testName : 'last name',
        newValue : '',
        method : 'fillLastNameField',
        errorLocator: 'lastNameError',
        message : EMPTY_LASTNAME_MESSAGE,
    },
    {
        testName : 'address',
        newValue : '',
        method : 'fillAddressField',
        errorLocator: 'addressError',
        message : EMPTY_ADDRESS_MESSAGE,
    },
    {
        testName : 'city',
        newValue : '',
        method : 'fillCityField',
        errorLocator: 'cityError',
        message : EMPTY_CITY_MESSAGE,
    },
    {
        testName : 'state',
        newValue : '',
        method : 'fillStateField',
        errorLocator: 'stateError',
        message : EMPTY_STATE_MESSAGE,
    },
    {
        testName : 'Zip Code',
        newValue : '',
        method : 'fillZipCodeField',
        errorLocator: 'zipCodeError',
        message : EMPTY_ZIPCODE_MESSAGE
    },
];

parameters.forEach(({ testName, method, newValue, errorLocator, message}) => {
    test.describe('Update profile with invalid data', () => {
        test(`Update profile with empty ${testName}`, async({ registeredUser, userHomePage, updateProfilePage}) => {
            await allure.severity('normal');
            
            await userHomePage.clickUpdateContactInfoButton();
            await updateProfilePage.assertPhoneHasValue(registeredUser.phone);
            await updateProfilePage[method](newValue);
            await updateProfilePage.assertPhoneHasValue(registeredUser.phone);
            await updateProfilePage.clickUpdateProfileButton();
            await updateProfilePage.errorMessageIsVisble(updateProfilePage[errorLocator], message)
        });
    });
})