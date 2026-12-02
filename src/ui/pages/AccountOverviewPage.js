import { testStep, expect } from "../../common/helpers/pwHelpers";
import {
    BASIC_BALANCE,
    BASIC_TOTAL_BALANCE,
    MINIMUM_AMOUNT
} from "../constants/amounts";

export class AccountOverviewPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.mainAccountId = page.locator('a[href*="activity.htm?id="]');
        this.totalRow = page.getByRole('row').filter({ hasText : 'Total'});

    
    }

    async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
    }

    async getAccountId() {
        return await this.step(`Get account ID`, async() => {
            const accountId =  await this.mainAccountId.innerText();
            return accountId;
        });
    }

    getAccountRow(accountId) {
        return this.page.getByRole('row').filter( { has : this.page.getByRole('link', {name : accountId})});
    };

    getBalanceLocator(accountId) {
        return this.getAccountRow(accountId).getByRole('cell').nth(1);
    };

    getAvailableAmountLocator(accountId) {
        return this.getAccountRow(accountId).getByRole('cell').nth(2);
    };

    async assertAccountBalanceHasCorrectValue(accountId) {
        await this.step(`Assert that 'Balance' has correct value`, async() => {
            await expect(this.getBalanceLocator(accountId)).toHaveText(BASIC_BALANCE);
        });
    }

    async assertNewAccountBalanceHasCorrectValue(newAccountId) {
        await this.step(`Assert that 'Balance' for new account has correct value`, async() => {
            await expect(this.getBalanceLocator(newAccountId)).toHaveText(MINIMUM_AMOUNT);
        });
    }

    async assertAvailableAmountHasCorrectValue(accountId) {
        await this.step(`Assert that 'Available Amount' has correct value`, async() => {
            await expect(this.getAvailableAmountLocator(accountId)).toHaveText(BASIC_BALANCE);
        });
    }

    async assertNewAccountAvailableAmountHasCorrectValue(newAccountId) {
        await this.step(`Assert that 'Available Amount' for new account has correct value`, async() => {
            await expect(this.getAvailableAmountLocator(newAccountId)).toHaveText(MINIMUM_AMOUNT);
        });
    }

    async assertTotalHasCorrectAmount() {
        await this.step(`Assert that 'Total' has correct amount`, async() => {
            await expect(this.totalRow).toHaveText(BASIC_TOTAL_BALANCE);
        });
    }

    async assertMainAccountHasCorrectAmountAfterTransf(accountId, formattedBalance) {
        await this.step(`Assert that main account has correct amount after transfer`, async() => {
            await expect(this.getBalanceLocator(accountId)).toHaveText(formattedBalance);
        });
    } 

    async assertMainAccountHasCorrectAmountAfterLoan(accountId, fromattedBalanceAfterLoan) {
        await this.step(`Assert that main account has correct amount after loan request`, async() => {
            await expect(this.getBalanceLocator(accountId)).toHaveText(fromattedBalanceAfterLoan);
        });
    } 

    async assertNewAccountHasCorrectAmountAfterLoan(loanAccountId, balanceLoanAccount) {
        await this.step(`Assert that new account has correct amount after loan request`, async() => {
            await expect(this.getBalanceLocator(loanAccountId)).toHaveText(balanceLoanAccount);
        });
    }
}