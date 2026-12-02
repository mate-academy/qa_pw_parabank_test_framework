import { test } from '../_fixtures/fixtures';
import { generatePayeeData } from '../../src/common/helpers/generatePayeeData';
import { ENTER_VALID_AMOUNT, EMPTY_AMOUNT } from '../../src/ui/constants/otherErrorMessages';
import * as allure from 'allure-js-commons';

const parameters = [
    {
        testName : 'empty amount',
        amount : '',
        message : EMPTY_AMOUNT,
    },
    {
        testName : 'non-numeric ammount',
        amount : 'abc_)(*&',
        message : ENTER_VALID_AMOUNT,
    },
];

parameters.forEach(({ testName, amount, message }) => {
    test.describe('Bill pay negative', () => {
        test(`Pay bill with ${testName}`, async({ 
    page, 
    registeredUser, 
    mainAccountId, 
    userHomePage,
    billPayPage 
}) => {
    await allure.severity('critical');
    await userHomePage.clickBillPayButton();
    const payee = generatePayeeData();
    await billPayPage.fillPaymentForm(payee, amount, mainAccountId);
    await billPayPage.clickSendPaymentButton();
    await billPayPage.assertErrorMessageIsVisibleWhenAmounIsInvalid(message);
        });
    });
})