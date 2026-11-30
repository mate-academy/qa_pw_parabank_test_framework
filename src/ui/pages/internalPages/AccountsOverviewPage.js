import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class AccountsOverviewPage extends InternalBasePage{
  #pageHeader;
  #accountTable;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Accounts Overview'});
    this.#accountTable = this.page.locator('#accountTable');
    this.accountTableBody = this.page.locator('tbody tr');
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Accounts Overview" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertAccontTableIsVisible() {
    await this.step(`Assert "Account Table" is visible`, async () => {
      await expect(this.#accountTable).toBeVisible();
    });
  }

  async waitForFirstRowVisible() {
    await this.step(`Assert "Acc Table" body is visible`, async () => {
      await this.accountTableBody.first().waitFor();
    });
  }

  async assertAccontTableRowsGreaterThanOne() {
    await this.step(`Assert "Acc Table" body is visible`, async () => {
      const rowCount = await this.accountTableBody.count();
      expect(rowCount).toBeGreaterThan(1);
    });
  }
}
