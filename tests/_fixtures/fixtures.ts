import { mergeTests } from '@playwright/test';
import { test as paymentsTest } from './fixturesPayments';
import { test as profileTest } from './fixturesProfile';
import { test as loansTest } from './fixturesLoans';

// Each file extends the one it depends on:
// generic -> auth -> accounts -> payments / loans, auth -> profile
export const test = mergeTests(paymentsTest, profileTest, loansTest);
