import { test as base } from '@playwright/test';
import { WebFormPage } from '../pages/WebFormPage';

type Fixtures = {
  webFormPage: WebFormPage;
};

export const test = base.extend<Fixtures>({
  webFormPage: async ({ page }, use) => {
    const webFormPage = new WebFormPage(page);
    await use(webFormPage);
  },
});

export { expect } from '@playwright/test';
