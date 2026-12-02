import { test } from '../_fixtures/fixtures';
import { generateUserData } from '../../src/common/helpers/generateUserData';
import { signUpUser } from '../../src/common/helpers/signUpUser';
import * as allure from 'allure-js-commons';


test('Sign up with valid data', async ({ page, mainPage, userHomePage }) => {
    await allure.severity('blocker');
    
    const user = generateUserData();

    await mainPage.openParabankSite();
    await mainPage.openRegisterPage();
    await signUpUser(page, user);
    await userHomePage.assertWelcomeMessageIsVisible(user.username);
    await userHomePage.assertWelcomeMessageHasCorrectText(user.username);
});
