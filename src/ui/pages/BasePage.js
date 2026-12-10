import { expect, testStep } from '../../common/helpers/pwHelpers';

export class BasePage {
  constructor(page, userId = 0) {
    this.page = page;
    this.userId = userId;
    this.rightPanel = page.locator('#rightPanel');
    this.pageTitle = this.rightPanel.locator('h1.title').first();
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }

  // Parabank ids contain dots, e.g. 'customer.firstName'
  fieldById(id) {
    return this.page.locator(`[id="${id}"]`);
  }

  async assertPageTitleIsVisible(title) {
    await this.step(`Assert the '${title}' page title is visible`, async () => {
      await expect(
        this.rightPanel.getByRole('heading', { name: title }),
      ).toBeVisible();
    });
  }
}
