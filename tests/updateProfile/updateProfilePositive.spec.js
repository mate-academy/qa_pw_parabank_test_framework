import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/common/helpers/signUpUser';
import { generateNewAddress, 
        generateNewFirstName, 
        generateNewLastName,
        generateNewCity,
        generateNewState,
        generateNewZipCode
     } from '../../src/common/helpers/generateUserData';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'first name',
        newValue : generateNewFirstName(),
        method : 'fillFirstNameField',
        locator : 'firstName',
    },
    {
        testName : 'last name',
        newValue : generateNewLastName(),
        method : 'fillLastNameField',
        locator : 'lastName',
    },
    {
        testName : 'address',
        newValue : generateNewAddress(),
        method : 'fillAddressField',
        locator : 'address',
    },
    {
        testName : 'city',
        newValue : generateNewCity(),
        method : 'fillCityField',
        locator : 'city',
    },
    {
        testName : 'state',
        newValue : generateNewState(),
        method : 'fillStateField',
        locator : 'state',
    },
    {
        testName : 'Zip Code',
        newValue : generateNewZipCode(),
        method : 'fillZipCodeField',
        locator : 'zipCode',
    },
];

parameters.forEach(({ testName, method, newValue, locator}) => {
    test.describe('Update profile with valid data', () => {
        test(`Update profile with ${testName}`, async({ page, registeredUser, userHomePage, updateProfilePage}) => {
            await allure.severity('critical');
            
            await userHomePage.clickUpdateContactInfoButton();
            await updateProfilePage.assertPhoneHasValue(registeredUser.phone);
            await updateProfilePage[method](newValue);
            await updateProfilePage.assertPhoneHasValue(registeredUser.phone);
            await updateProfilePage.clickUpdateProfileButton();
            await updateProfilePage.assertProfileUpdatedMessageIsVisible();
            await page.reload();
            await updateProfilePage.assertFieldIsUpdatedWithNewValue(updateProfilePage[locator], testName, newValue);
        });
    });
})