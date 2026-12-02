import { test } from '../_fixtures/fixtures';
import { generateUserData } from '../../src/common/helpers/generateUserData';
import { 
    EMPTY_FIRSTNAME_MESSAGE,
    EMPTY_LASTNAME_MESSAGE,
    EMPTY_ADDRESS_MESSAGE,
    EMPTY_CITY_MESSAGE,
    EMPTY_STATE_MESSAGE,
    EMPTY_ZIPCODE_MESSAGE,
    EMPTY_SSN_MESSAGE,
    EMPTY_UERNAME_MESSAGE,
    EMPTY_PASSWORD_MESSAGE,
    EMPTY_CONFIRM_MESSAGE
 } from '../../src/ui/constants/authErrorMessages';

import * as allure from 'allure-js-commons';


const user = generateUserData();

const parameters = [
    {
        ...user,
        firstName : '',
        testName : `empty first name`,
        message : EMPTY_FIRSTNAME_MESSAGE,
    },
    {
        ...user,
        lastName : '',
        testName : 'empty last name',
        message : EMPTY_LASTNAME_MESSAGE,

    },
    {
        ...user,
        address: '',
        testName : 'empty address',
        message : EMPTY_ADDRESS_MESSAGE,
    },
    {
        ...user,
        city: '',
        testName : 'empty city',
        message: EMPTY_CITY_MESSAGE,
    },
    {
        ...user,
        state: '',
        testName: 'empty state',
        message: EMPTY_STATE_MESSAGE,
    },
    {
        ...user,
        zipCode: '',
        testName: 'empty ZipCode',
        message: EMPTY_ZIPCODE_MESSAGE,
    }, 
    {
        ...user,
        ssn: '',
        testName: 'empty SSN',
        message: EMPTY_SSN_MESSAGE,
    },
    {
        ...user,
        username: '',
        testName: 'empty username',
        message: EMPTY_UERNAME_MESSAGE,
    },
    {
        ...user,
        password: '',
        testName: 'empty password',
        message: EMPTY_PASSWORD_MESSAGE,
    },
    {
        ...user,
        confirmPassword: '',
        testName: 'empty confirm',
        message: EMPTY_CONFIRM_MESSAGE,
    }
]

parameters.forEach(({testName, message, ...userData
}) => {
    test.describe(`Sign up negative`, () => {
        test(`Sign up with ${testName} `, async ({ mainPage, registerPage }) => {
            await allure.severity('critical');
            
            await mainPage.openParabankSite();
            await mainPage.openRegisterPage();
            await registerPage.submitRegistrationForm(userData);
            await registerPage.assertErrorMessageIsVisible(message);
        });
    })
})
