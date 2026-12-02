import { RegisterPage } from '../../ui/pages/RegisterPage';
import { MainPage } from '../../ui/pages/MainPage';
//import { generateUsername } from './generateUserData';//

export async function signUpUser(page, user) {
    const registerPage = new RegisterPage(page);
    const mainPage = new MainPage(page);
    await registerPage.submitRegistrationForm(user);


    /*
     while (true) {
        await registerPage.submitRegistrationForm(user);

        const usernameAlreadyExists = await registerPage.isUsernameAlreadyExists();

        if (!usernameAlreadyExists) {
            break;
        }

        user.username = generateUsername();
    }*/
}