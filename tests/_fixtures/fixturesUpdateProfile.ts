import { test as base } from '@playwright/test';
import { UpdateProfilePage } from '../../src/ui/pages/UpdateProfilePage';

export const test = base.extend<{
  updateProfilePage;
}>({
  updateProfilePage: async ({ page }, use) => {
    const updateProfilePage = new UpdateProfilePage(page);

    await use(updateProfilePage);
  },
});