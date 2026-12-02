import { testStep, expect } from '../../common/helpers/pwHelpers';
import { BILL_COMPLETED } from '../constants/successfulMessages';

export class BillPayPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.payeeName = page.locator('input[name="payee.name"]');
        this.payeeAddress = page.locator('input[name="payee.address.street"]');
        this.payeeCity = page.locator('input[name="payee.address.city"]');
        this.payeeState = page.locator('input[name="payee.address.state"]');
        this.payeeZipCode = page.locator('input[name="payee.address.zipCode"]');
        this.payeePhone = page.locator('input[name="payee.phoneNumber"]');
        this.payeeAccount = page.locator('input[name="payee.accountNumber"]');
        this.verifyAccount = page.locator('input[name="verifyAccount"]');
        this.amount = page.locator('input[name="amount"]');
        this.fromAccount = page.locator('[name="fromAccountId"]');
        this.sendPaymentButton = page.getByRole('button', { name : 'Send Payment'});
        this.billPaymentComplete = page.locator('h1', { hasText : BILL_COMPLETED});
        this.errorMessageLocator = (message) => page.locator('.error', { hasText : message});

    }

    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async fillPayeeNameField(payeeName) {
        await this.step(`Fille 'Payee Name' field`, async() => {
            await this.payeeName.fill(payeeName);
        });
    }

    async fillPayeeAddressField(payeeAddress) {
        await this.step(`Fille 'Payee Address' field`, async() => {
            await this.payeeAddress.fill(payeeAddress);
        });
    }

    async fillPayeeCityField(payeeCity) {
        await this.step(`Fille 'Payee City' field`, async() => {
            await this.payeeCity.fill(payeeCity);
        });
    }

    async fillPayeeStateField(payeeState) {
        await this.step(`Fille 'Payee State' field`, async() => {
            await this.payeeState.fill(payeeState);
        });
    }

    async fillPayeeZipCodeField(payeeZipCode) {
        await this.step(`Fille 'Payee ZipCode' field`, async() => {
            await this.payeeZipCode.fill(payeeZipCode);
        });
    }
    async fillPayeePhoneField(payeePhone) {
        await this.step(`Fille 'Payee Phone' field`, async() => {
            await this.payeePhone.fill(payeePhone);
        });
    }

    async fillPayeeAccount(payeeAccount) {
        await this.step(`Fille 'Payee Account' field`, async() => {
            await this.payeeAccount.fill(payeeAccount);
        });
    }

    async fillVerifyAccount(verifyAccount) {
        await this.step(`Fille 'Verify Account' field`, async() => {
            await this.verifyAccount.fill(verifyAccount);
        });
    }

    async fillAmountField(amount) {
        await this.step(`Fille 'Amount' field`, async() => {
            await this.amount.fill(amount);
        });
    }

    async selectAccountFrom(mainAccountId) {
        await this.step(`Select account from which the bill will be payed`, async() => {
            await this.fromAccount.selectOption(mainAccountId);
        });
    }

    async clickSendPaymentButton() {
        await this.step(`Click on the 'Send Payment' button`, async() => {
            await this.sendPaymentButton.click();
        });
    }

    async fillPaymentForm(payee, amount, mainAccountId) {
        await this.step(`Fill payment form`, async() => {
        await this.fillPayeeNameField(payee.name);
        await this.fillPayeeAddressField(payee.address);
        await this.fillPayeeCityField(payee.city);
        await this.fillPayeeStateField(payee.state);
        await this.fillPayeeZipCodeField(payee.zipCode);
        await this.fillPayeePhoneField(payee.phone);
        await this.fillPayeeAccount(payee.accountId);
        await this.fillVerifyAccount(payee.accountId);
        await this.fillAmountField(amount);
        await this.selectAccountFrom(mainAccountId);
        });
    }

    async assertBillComletedMessageIsVisible() {
        await this.step(`Assert that ${BILL_COMPLETED} message is visible`, async() => {
            await expect(this.billPaymentComplete).toBeVisible();
        });
    }

    async assertErrorMessageIsVisibleWhenAmounIsInvalid(message) {
        await this.step(`Assert that ${message} is visible when amount is invalid`, async() => {
            await expect(this.errorMessageLocator(message)).toBeVisible();
        });
    }
}