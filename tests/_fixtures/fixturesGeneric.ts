import { test as base } from '@playwright/test';
import { Logger } from '../../src/common/logger/Logger';
import * as allure from 'allure-js-commons';
import { parseTestTreeHierarchy } from '../../src/common/helpers/allureHelpers';
import { generateUserData } from '../../src/common/helpers/generateUserData';
import { signUpUser } from '../../src/common/helpers/signUpUser';

export const test = base.extend<
  {
    infoTestLog;
    addAllureTestHierarchy;
    page1;
    page2;
    user;
    registeredUser
  },
  {
    logger;
  }
>({
  logger: [
    async ({}, use) => {
      const logger = new Logger('error');

      await use(logger);
    },
    { scope: 'worker' },
  ],
  infoTestLog: [
    async ({ logger }, use, testInfo) => {
      const indexOfTestSubfolderStart = testInfo.file.indexOf('/tests') + 7;
      const fileName = testInfo.file.substring(indexOfTestSubfolderStart);

      logger.info(`Test started: ${fileName}`);

      await use('infoTestLog');

      logger.info(`Test completed: ${fileName}`);
    },
    { scope: 'test', auto: true },
  ],
  addAllureTestHierarchy: [
    async ({ logger }, use, testInfo) => {
      const fileName = testInfo.file;

      const [parentSuite, suite, subSuite] = parseTestTreeHierarchy(
        fileName,
        logger,
      );

      await allure.parentSuite(parentSuite);
      await allure.suite(suite);
      if (subSuite) {
        await allure.subSuite(subSuite);
      }

      await use('addAllureTestHierarhy');
    },
    { scope: 'test', auto: true },
  ],
  page1 : async({ page }, use) => {
    await use(page);
  },

  page2 : async({ browser }, use) => {
    const context2 = await browser.newContext();
    const page2 =  await context2.newPage();

    await use(page2);
  },

  user : async({}, use) => {
    const user = generateUserData();

    await use(user);
  },

  registeredUser : async ({page, user, mainPage, userHomePage }, use) => {
    await mainPage.openParabankSite();
    await mainPage.openRegisterPage();
    await signUpUser(page, user);
    await userHomePage.assertWelcomeMessageIsVisible(user.username);
    await userHomePage.assertWelcomeMessageHasCorrectText(user.username);
    await userHomePage.clickAccountOverviewButton();

    await use(user);
  }
});
