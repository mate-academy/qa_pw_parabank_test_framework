import { test } from '../_fixtures/fixtures';
import { MainPage } from '../../src/ui/pages/MainPage';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        username : 'valid',
        password : '',
        testName : 'empty password', 
    },
    {
        username : '',
        password : 'valid',
        testName : 'empty username',
    }
]

parameters.forEach(({ username, password, testName}) => {
    test(`Sign in with ${testName}`, async({ page2, registeredUser}) => {
    await allure.severity('critical');
    
    const mainPage2 = new MainPage(page2);

    await mainPage2.openParabankSite();
    await mainPage2.fillUsernameField(
        username === 'valid' ? registeredUser.username : username
    );
    await mainPage2.fillPasswordField(
        password === 'valid' ? registeredUser.password : password
    ); 
    await mainPage2.clickLogInButton();
    await mainPage2.assertUsernameOrPasswordErrorIsVisible();
    });
});