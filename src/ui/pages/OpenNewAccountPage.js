import { expect, testStep } from '../../common/helpers/pwHelpers';

export class OpenNewAccountPage {
    constructor(page, userId = 0) {
        this.page = page;
        this.userId = userId;
        this.typeOfAccount = page.locator('#type');
        this.chooseAccounId = page.locator('#fromAccountId');
        this.openNewAccountButton = page.getByRole('button', { name : 'Open New Account'});
        this.accountIsOpenedText = page.locator('p', { hasText : 'Congratulations, your account is now open.'});
        this.openedAccountId = page.locator('a#newAccountId[href*="activity.htm?id="]')
    }

     async step(title, stepToRun) {
        return await testStep(title, stepToRun, this.userId);
      }

      async selectCheckingOption() {
        await this.step(`Select 'CHECKING' option`, async() => {
            await this.typeOfAccount.selectOption('0');
        });
      }

      async selectAcountId(accountId) {
        await this.step(`Select account ID`, async() => {
            await this.chooseAccounId.selectOption(accountId);
        });
      }

      async clickOpenNewAccountButton() {
        await this.step(`Click on the 'Open new account' button`, async() => {
            await this.openNewAccountButton.click();
        });
      }

      async assertAccountIsOpenedMessageIsVisible() {
        await this.step(`Assert that 'Account is opened' message is visible`, async() => {
            await expect(this.accountIsOpenedText).toBeVisible();
        });
      }

    async getNewAccountId() {
        const newAccountId = await this.openedAccountId.innerText();
        return newAccountId;
      }

    async assertNewAcountIdHasCorrectValue(newAccountId) {
        await this.step(`Assert that new account Id has correct value`, async() => {
            await expect(this.openedAccountId).toHaveText(newAccountId);
        });
    }

    async selectSavingsOption() {
        await this.step(`Select 'SAVINGS' option`, async() => {
            await this.typeOfAccount.selectOption('1');
        });
    }
}