import { test as pagesInit } from './fixturesPages';
import { test as genericTest } from './fixturesGeneric';

import {
    getMainAccountId,
    getNewAccountId,
    openNewAccountForChecking
} from '../../src/common/helpers/accountIdHelpers';

import { mergeTests } from '@playwright/test';

const base = mergeTests(genericTest, pagesInit);

export const test = base.extend<{
    mainAccountId : string;
    newAccountId : string;
}> ({
    mainAccountId : async({accountOverviewPage, registeredUser}, use) => {
        const mainAccountId = await getMainAccountId(accountOverviewPage);

        await use(mainAccountId);
    },

    newAccountId : async({openNewAccountPage, mainAccountId, userHomePage}, use) => {
        await openNewAccountForChecking(openNewAccountPage, mainAccountId, userHomePage);
        const newAccountId = await getNewAccountId(openNewAccountPage);

        await use(newAccountId);
    }
})