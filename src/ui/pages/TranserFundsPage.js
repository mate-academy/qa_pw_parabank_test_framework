import { testStep, expect } from '../../common/helpers/pwHelpers';
import { INTERNAL_ERROR } from '../constants/otherErrorMessages';

export class TransferFundsPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.amountField = page.locator('#amount');
        this.fromAccount = page.locator('#fromAccountId');
        this.toAccount = page.locator('#toAccountId');
        this.transferButton = page.getByRole('button', { name : 'Transfer'});
        this.transferCompeteMessage = page.locator('h1', { hasText : 'Transfer Complete!'});
        this.transferDetailsMessage = page.locator('p',  {hasText : ' has been transferred from account #'});
        this.internalErrorLocator = page.locator('.error', { hasText : INTERNAL_ERROR});

    }

    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async selectAccountFromWhichTransferMonet(accountId) {
        await this.step(`Select account from which money will be transfered`, async() => {
            await this.fromAccount.selectOption({ value: String(accountId) });
        });
    }

    async selectAccountoToWhichMoneyWillBeTransered(newAccountId) {
        await this.step(`Select account to which monye will be transfered`, async() => {
            await this.toAccount.selectOption({ value: String(newAccountId) });
        });
    }

    async enterAmount(amount) {
        await this.step(`Enter valid amount`, async() => {
            await this.amountField.fill(amount);
        });
    }

    async clickTransferButton() {
        await this.step(`Click on the 'Transfer' button`, async() => {
            await this.transferButton.click();
        });
    }

    async assertTransferCompleteMessageIsVisible() {
        await this.step(`Assert that 'Transfer Complete' message is visible`, async() => {
            await expect(this.transferCompeteMessage).toBeVisible();
        });
    }

    async assertMessageHasDetailsAboutTransfer(accountId, amount, newAccountId) {
        await this.step(`Assert that message has details abouttransfer`, async() => {
            await expect(this.transferDetailsMessage)
            .toHaveText(`$${amount} has been transferred from account #${accountId} to account #${newAccountId}.`);
        });
    }

    async assertErrorMessageForInvalidAmountInVisible() {
        await this.step(`Assert that ${INTERNAL_ERROR} meesage is visible when trying transfer invalid amount`, async() => {
            await expect(this.internalErrorLocator).toHaveText(INTERNAL_ERROR);
        })
    }
  
}