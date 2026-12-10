import { test as authTest } from './fixturesAuth';
import { UpdateContactInfoPage } from '../../src/ui/pages/profile/UpdateContactInfoPage';

export const test = authTest.extend<{
  updateContactInfoPage: UpdateContactInfoPage;
}>({
  updateContactInfoPage: async ({ page }, use) => {
    await use(new UpdateContactInfoPage(page));
  },
});
