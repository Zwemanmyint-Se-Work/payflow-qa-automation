
import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';

type TestFixtures = {
    loginPage: LoginPage;
};

export const test = base.extend<TestFixtures>({
    loginPage: async ({ page }, use) => {
        const loginPage = new LoginPage(page);

        // Setup
        await loginPage.open();

        // Provide fixture to the test
        await use(loginPage);

        // Teardown is handled by Playwright's page fixture
    },
});

export { expect };
