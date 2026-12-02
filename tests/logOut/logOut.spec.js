import { test } from '../_fixtures/fixtures';
import { signUpUser } from '../../src/common/helpers/signUpUser';
import { MainPage } from '../../src/ui/pages/MainPage';
import { UserHomePage } from '../../src/ui/pages/UserHomePage';
import * as allure from 'allure-js-commons';


test(`Log out`, async({ page2, registeredUser}) => {

    await allure.severity('blocker');

    const mainPage2 = new MainPage(page2);
    const userHomePage2 = new UserHomePage(page2);

    await mainPage2.openParabankSite();
    await mainPage2.fillUsernameField(registeredUser.username);
    await mainPage2.fillPasswordField(registeredUser.password);
    await mainPage2.clickLogInButton();
    await userHomePage2.clickLogOutButton();
    await mainPage2.assertLoginFormIsVisible();
});