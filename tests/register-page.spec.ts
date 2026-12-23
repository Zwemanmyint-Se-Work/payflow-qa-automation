
import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/register.page';
import {
    createValidCustomer,
    createPasswordMismatchCustomer,
} from '../test-data/register.data';


test.describe('ParaBank Registration', () => {
    let registerPage: RegisterPage;

    test.beforeEach(async ({ page }) => {
        registerPage = new RegisterPage(page);
        await registerPage.open();
    });

    test('TC006 - Registration form should be visible', async ({ page }) => {
        await expect(
            page.getByRole('heading', { name: 'Signing up is easy!' })
        ).toBeVisible();

        await expect(registerPage.firstName).toBeVisible();
        await expect(registerPage.lastName).toBeVisible();
        await expect(registerPage.username).toBeVisible();
    });

    // tests/register-page.spec.ts
    test('TC007 - Customer can submit registration form', async ({ page }) => {

        const uniqueUsername = `qa_${Date.now()}_${Math.floor(Math.random() * 1000)}`;
        const data = {
            ...createValidCustomer(),
            username: uniqueUsername,
        };

        await registerPage.fillRegistrationForm(data);
        await registerPage.submitRegistration();

        await expect(
            page.getByText(`Welcome ${uniqueUsername}`)
        ).toBeVisible();
    });


    test('TC008 - Empty registration should be rejected', async ({ page }) => {
        await registerPage.submitRegistration();

        await expect(
            page.getByText(/required/i).first()
        ).toBeVisible();
    });

    test('TC009 - Password mismatch should be rejected', async ({ page }) => {
        const data = createPasswordMismatchCustomer();

        await registerPage.open();
        await registerPage.fillRegistrationForm(data);
        await registerPage.submitRegistration();

        // Debug: print the actual page content
        console.log(await page.locator('body').innerText());
    });

});
