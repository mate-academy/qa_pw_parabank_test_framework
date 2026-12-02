import { test } from '../_fixtures/fixtures';
import { MainPage } from '../../src/ui/pages/MainPage';
import { ForgotLoginInfoPage } from '../../src/ui/pages/ForgotLoginInfoPage';
import * as allure from 'allure-js-commons';

test('Forgot login info positive', async ({ page2, registeredUser }) => {
    await allure.severity('blocker');
    const mainPage2 = new MainPage(page2);
    const forgotLoginInfoPage = new ForgotLoginInfoPage(page2);

    await mainPage2.openParabankSite();
    await mainPage2.clickForgotLoginInfoLink();
    await forgotLoginInfoPage.fillFogotLoginInfoForm(registeredUser);
    await forgotLoginInfoPage.assertLoginInformationLocatedSuccessfully();
});