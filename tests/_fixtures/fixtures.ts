import { mergeTests } from '@playwright/test';
import { test as genericTest } from './fixturesGeneric';
import { test as registerTest } from './fixturesRegister';
import { test as loginTest } from './fixturesLogin';
import { test as openAccountTest } from './fixturesOpenAccount';
import { test as overviewTest } from './fixturesOverview';
import { test as accountDetailsTest } from './fixturesAccountDetails';
import { test as transferFundsTest } from './fixturesTransferFunds';
import { test as billPayTest } from './fixturesBillPay';
import { test as updateProfileTest } from './fixturesUpdateProfile';
import { test as findTransactionTest } from './fixturesFindTransaction';
import { test as transactionDetailsTest } from './fixturesTransactionDetails';

export const test = mergeTests(genericTest, 
  registerTest, 
  loginTest, 
  openAccountTest, 
  overviewTest, 
  accountDetailsTest,
  transferFundsTest,
  billPayTest,
  updateProfileTest,
  findTransactionTest,
  transactionDetailsTest,
);
