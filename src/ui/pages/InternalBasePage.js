import { testStep } from '../../common/helpers/pwHelpers';
import { BasePage } from './BasePage';
import { InternalNavigation } from '../components/InternalNavigation';

export class InternalBasePage extends BasePage {
  constructor(page, userId = 0) {
    super(page, userId);
    this.navigation = new InternalNavigation(this.page, userId);
  }

  async step(title, stepToRun) {
    return await testStep(title, stepToRun, this.userId);
  }
}
