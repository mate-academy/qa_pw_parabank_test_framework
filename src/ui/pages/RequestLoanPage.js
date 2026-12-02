import { expect, testStep } from '../../common/helpers/pwHelpers';
import { LOAN_REQUEST_APPROVED } from '../constants/successfulMessages';
import { INTERNAL_ERROR } from '../constants/otherErrorMessages';

export class RequestLoanPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.loanAmountField = page.locator('#amount');
        this.downPaymentField = page.locator('#downPayment');
        this.fromAccountField = page.locator('#fromAccountId');
        this.applyNowButton = page.getByRole('button', { name: 'Apply Now' });
        this.loanRequestApproved = page.locator('p', { hasText : LOAN_REQUEST_APPROVED });
        this.newIdAccount = page.locator('a[id="newAccountId"][href*="/parabank/activity.htm?id="]');
        this.accountId = page.locator('#newAccountId');
        this.errorWhenLoanRequestInvalid = page.locator('p', { hasText : INTERNAL_ERROR});
    }

    
    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async fillLoanAmountField(loanAmount) {
        await this.step(`Fill 'Loan Amount' field`, async() => {
            await this.loanAmountField.fill(loanAmount);
        });
    }

    async fillDownPaymentFiled(downAmount) {
        await this.step(`Fill 'Down Payment field'`, async() => {
            await await this.downPaymentField.fill(downAmount);
        });
    }

    async selectAccountFrom(accountId) {
        await this.step(`Select an account from with loan will be requested`, async() => {
            await this.fromAccountField.selectOption(accountId);
        });
    }

    async clickApplyNowButton() {
        await this.step(`Click on the 'Apply Now' button`, async() => {
            await this.applyNowButton.click();
        });
    }

    async assertLoanRequestApprovedMessageIsVisible() {
        await this.step(`Assert that ${LOAN_REQUEST_APPROVED} is visible`, async() => {
            await expect(this.loanRequestApproved).toBeVisible();
        });
    }

    async getLoanAccountId() {
        const loanAccountId = await this.newIdAccount.innerText();

        return loanAccountId;
    }

    async assertLoanAccountIdIsVisible() {
        await this.step(`Assert that loan account number is visible`, async() => {
            await expect(this.accountId).toBeVisible();
        });
    }

    async assertErrorForInvalidLoanRequestHasCorrectText() {
        await this.step(`Assert that error message is visible for invalid loan request`, async() => {
            await expect(this.errorWhenLoanRequestInvalid).toHaveText(INTERNAL_ERROR);
        });
    }
}