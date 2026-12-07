import { generateNewUserData } from "../../../common/testData/generateNewUserData";

const MAX_ATTEMPTS = 5;

export async function registerUser(registerPage, logger, firstUser) {
  let user = firstUser;

  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    await registerPage.open();
    await registerPage.fillRegisterForm(user);
    await registerPage.clickRegisterButton();

    const result = await registerPage.waitForRegisterResult();

    if (result === 'success') {
      return user;
    }

    logger.info(
      `Username is taken, attempt ${attempt} of ${MAX_ATTEMPTS}. Retrying`,
    );
    user = generateNewUserData(logger);
  }

  throw new Error(`Could not register a user in ${MAX_ATTEMPTS} attempts`);
}