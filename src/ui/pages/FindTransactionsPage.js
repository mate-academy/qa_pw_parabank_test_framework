import { expect, testStep } from '../../common/helpers/pwHelpers';

export class FindTransactionsPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.selectAnAccountLocator = page.locator('#accountId');
        this.findByTransactionId = page.locator('#transactionId');
        this.findByIdButton = page.locator('[class="button"][id = "findById"]');
        this.findByDate = page.locator('#transactionDate');
        this.findByDateButton = page.locator('[class="button"][id = "findByDate"]');
        this.fromDate = page.locator('#fromDate');
        this.toDate = page.locator('#toDate');
        this.findByDateRangeButton = page.locator('[class="button"][id = "findByDateRange"]');
        this.findByAmount = page.locator('#amount');
        this.findByAmountButton = page.locator('[class="button"][id ="findByAmount"]');
        this.billPaymentToPayee = (payeeName) => page.getByRole('link', { 
            name : `Bill Payment to ${payeeName}`,
            exact : true});
    
        }

    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async selectAnAccount(mainAccount) {
        await this.step(`Select an account to find transaction`, async() => {
            await this.selectAnAccountLocator.selectOption(mainAccount);
        });
    }

    async fillFindByTransactionIdField(transactionId) {
        await this.step(`Fill 'Find by transaction ID' field`, async() => {
            await this.findByTransactionId.fill(transactionId);
        });
    }

    async clickFindByIdButton() {
        await this.step(`Click on the 'Find transaction' button`, async() => {
            await this.findByIdButton.click();
        });
    }

    async fillFindByDateField(date) {
        await this.step(`Fill 'Find by date' filed`, async() => {
            await this.findByDate.fill(date);
        });
    }

    async clickFindByDateButton() {
        await this.step(`Click on the 'Find transaction' button`, async() => {
            await this.findByDateButton.click();
        });
    }

    async fillFromDateField(fromDate) {
        await this.step(`Fill 'From date' field`, async() => {
            await this.fromDate.fill(fromDate);
        });
    }

    async fillToDateField(toDate) {
        await this.step(`Fill 'To date' field`, async() => {
            await this.toDate.fill(toDate);
        });
    }

    async clickFindByDateRangeButton() {
        await this.step(`Click 'Find by date range' button`, async() => {
            await this.findByDateRangeButton.click();
        });
    }

    async fillFindByAmountField(amount) {
        await this.step(`Fill 'Find by amount' field`, async() => {
            await this.findByAmount.fill(amount);
        });
    }

    async clickFindByAmountButton() {
        await this.step(`Click 'Find by amount' button`, async() => {
            await this.findByAmountButton.click();
        });
    }

    async assertTransactionFoundByPayeeNameIsVisible(payeeName) {
        await this.step(`Assert that transaction for ${payeeName} is visible`, async() => {
            await expect(this.billPaymentToPayee(payeeName)).toBeVisible();
        });
    }


}
