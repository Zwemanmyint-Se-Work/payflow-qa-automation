
import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { loginTestData } from '../test-data/login.data';

test.describe('ParaBank Login Page', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.open();
    });

    test('TC001 - Login page should load', async ({ page }) => {
        await expect(page).toHaveTitle(/ParaBank/);
        await expect(
            page.getByText('Customer Login')
        ).toBeVisible();
    });

    test('TC002 - Username field should be visible', async () => {
        await expect(loginPage.usernameInput).toBeVisible();
    });

    test('TC003 - Password field should be visible', async () => {
        await expect(loginPage.passwordInput).toBeVisible();
    });

    test('TC004 - Invalid username should be rejected', async ({ page }) => {
        const data = loginTestData.invalidUsername;

        await loginPage.login(data.username, data.password);

        await expect(page.getByRole('heading', { name: /error/i })).toBeVisible();
    });

    test('TC005 - Invalid password should be rejected', async ({ page }) => {
        const data = loginTestData.invalidPassword;

        await loginPage.login(data.username, data.password);

        await expect(page.getByRole('heading', { name: /error/i })).toBeVisible();
    });
});
