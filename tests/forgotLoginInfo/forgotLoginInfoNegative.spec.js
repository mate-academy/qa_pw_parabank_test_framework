import { test } from '../_fixtures/fixtures';
import { MainPage } from '../../src/ui/pages/MainPage';
import { ForgotLoginInfoPage } from '../../src/ui/pages/ForgotLoginInfoPage';
import { generateUserData } from '../../src/common/helpers/generateUserData';
import {
    EMPTY_FIRSTNAME_MESSAGE,
    EMPTY_LASTNAME_MESSAGE,
    EMPTY_ADDRESS_MESSAGE,
    EMPTY_CITY_MESSAGE,
    EMPTY_STATE_MESSAGE,
    EMPTY_ZIPCODE_MESSAGE,
    EMPTY_SSN_MESSAGE,
} from '../../src/ui/constants/authErrorMessages';
import * as allure from 'allure-js-commons';

const user = generateUserData();

const parameters = [
    { 
        ...user, 
        firstName: '', 
        testName: 'empty first name', 
        message: EMPTY_FIRSTNAME_MESSAGE 
    },
    { 
        ...user, 
        lastName: '', 
        testName: 'empty last name', 
        message: EMPTY_LASTNAME_MESSAGE 
    },
    { 
        ...user, 
        address: '', 
        testName: 'empty address', 
        message: EMPTY_ADDRESS_MESSAGE 
    },
    { 
        ...user, 
        city: '', 
        testName: 'empty city', 
        message: EMPTY_CITY_MESSAGE 
    },
    { 
        ...user, 
        state: '', 
        testName: 'empty state', 
        message: EMPTY_STATE_MESSAGE 
    },
    { 
        ...user, 
        zipCode: '', 
        testName: 'empty zip code', 
        message: EMPTY_ZIPCODE_MESSAGE },
    { 
        ...user, 
        ssn: '', 
        testName: 'empty ssn', 
        message: EMPTY_SSN_MESSAGE 
    },
];

test.describe('Forgot login info negative', () => {
    parameters.forEach(({ testName, message, ...userData }) => {
        test(`Forgot login info with ${testName}`, async ({ page2, registeredUser }) => {
            await allure.severity('normal');
            const mainPage2 = new MainPage(page2);
            const forgotLoginInfoPage2 = new ForgotLoginInfoPage(page2);

            const invalidUserData = {
                ...registeredUser,
                ...userData,
            };

            await mainPage2.openParabankSite();
            await mainPage2.clickForgotLoginInfoLink();
            await forgotLoginInfoPage2.fillFogotLoginInfoForm(invalidUserData);
            await forgotLoginInfoPage2.assertErrorMessageIsVisible(message);
        });
    });
});