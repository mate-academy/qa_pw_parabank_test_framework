import { InternalBasePage } from "../InternalBasePage";
import { expect } from "../../../common/helpers/pwHelpers";

export class TransferFundsPage extends InternalBasePage{
  #pageHeader;

   constructor(page, userId = 0) {
    super(page, userId);
    this.#pageHeader = this.page.getByRole(
      'heading', {name: 'Transfer Funds'});
    this.transferAnountField = this.page.locator('#amount');
    this.transferButton = this.page.getByRole('button', {name: 'Transfer'});
    this.transferCompleteText = this.page.getByRole(
      'heading', {name: 'Transfer Complete!'});
  }

  async assertPageHeaderIsVisible() {
    await this.step(`Assert "Transfer Funds" is visible`, async () => {
      await expect(this.#pageHeader).toBeVisible();
    });
  }

  async assertTransferCompleteTextIsVisible() {
    await this.step(`Assert "Transfer Complete" is visible`, async () => {
      await expect(this.transferCompleteText).toBeVisible();
    });
  }

  async fillAmountField(amount) {
    await this.step(`Fill transfer amount field`, async () => {
      await this.transferAnountField.fill(amount);
    });
  }

  async clickTransferButton() {
    await this.step(`Click transfer button`, async () => {
      await this.transferButton.click();
    });
  }
}
