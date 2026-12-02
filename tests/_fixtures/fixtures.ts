import { mergeTests } from '@playwright/test';
import { test as pagesInit } from './fixturesPages';
import { test as genericTest } from './fixturesGeneric';
import { test as accountIds } from './fixturesAccountId';
import { test as amount } from './fixturesPayment';

export const test = mergeTests(genericTest, pagesInit, accountIds, amount);
