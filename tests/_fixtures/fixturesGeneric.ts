import { test as base } from '@playwright/test';
import * as allure from 'allure-js-commons';
import { Logger } from '../../src/common/logger/Logger';
import { parseTestTreeHierarchy } from '../../src/common/helpers/allureHelpers';
import { generateNewUserData } from '../../src/common/testData/generateNewUserData';
import { User } from './fixtureTypes';

export const test = base.extend<
  {
    user: User;
    infoTestLog: string;
    addAllureTestHierarchy: string;
  },
  {
    logger: Logger;
  }
>({
  logger: [
    async ({}, use) => {
      const logger = new Logger('error');

      await use(logger);
    },
    { scope: 'worker' },
  ],
  user: async ({ logger }, use) => {
    const user = generateNewUserData(logger);

    await use(user);
  },
  infoTestLog: [
    async ({ logger }, use, testInfo) => {
      const filePath = testInfo.file.replaceAll('\\', '/');
      const indexOfTestSubfolderStart = filePath.indexOf('/tests') + 7;
      const fileName = filePath.substring(indexOfTestSubfolderStart);

      logger.info(`Test started: ${fileName}`);

      await use('infoTestLog');

      logger.info(`Test completed: ${fileName}`);
    },
    { scope: 'test', auto: true },
  ],
  addAllureTestHierarchy: [
    async ({ logger }, use, testInfo) => {
      const [parentSuite, suite, subSuite] = parseTestTreeHierarchy(
        testInfo.file,
        logger,
      );

      await allure.parentSuite(parentSuite);
      await allure.suite(suite);
      if (subSuite) {
        await allure.subSuite(subSuite);
      }

      await use('addAllureTestHierarchy');
    },
    { scope: 'test', auto: true },
  ],
});
