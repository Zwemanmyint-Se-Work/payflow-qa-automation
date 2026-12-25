
import { test, expect } from '../fixtures/test.fixture';
import { loginTestData } from '../test-data/login.data';

test.describe('ParaBank Login Page', () => {

    test('TC001 - Login page should load', async ({ loginPage }) => {
        await expect(loginPage.page).toHaveTitle(/ParaBank/);
        await expect(
            loginPage.page.getByText('Customer Login')
        ).toBeVisible();
    });

    test('TC002 - Username field should be visible', async ({ loginPage }) => {
        await expect(loginPage.usernameInput).toBeVisible();
    });

    test('TC003 - Password field should be visible', async ({ loginPage }) => {
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('TC004 - Invalid username should be rejected', async ({ loginPage }) => {
        const data = loginTestData.invalidUsername;

        await loginPage.login(data.username, data.password);

        await expect(
            loginPage.page.getByRole('heading', { name: /error/i })
        ).toBeVisible();
    });

    test('TC005 - Invalid password should be rejected', async ({ loginPage }) => {
        const data = loginTestData.invalidPassword;

        await loginPage.login(data.username, data.password);

        await expect(
            loginPage.page.getByRole('heading', { name: /error/i })
        ).toBeVisible();
    });
});
