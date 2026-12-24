import { Given, When, Then, After } from '@cucumber/cucumber';
import { chromium, Browser, Page } from '@playwright/test';
import { bddTestData } from '../test-data/bdd.data';

After(async () => {
    if (browser) {
        await browser.close();
    }
});

let browser: Browser;
let page: Page;

Given('the customer is on the ParaBank login page', async () => {
    browser = await chromium.launch({ headless: true });
    page = await browser.newPage();

    await page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );
});

When('the customer enters valid credentials', async () => {
    await page.getByRole('textbox')
        .nth(0)
        .fill(bddTestData.validLogin.username);

    await page.locator('input[type="password"]')
        .fill(bddTestData.validLogin.password);
});

When('the customer enters invalid credentials', async () => {
    await page.getByRole('textbox')
        .nth(0)
        .fill(bddTestData.invalidLogin.username);

    await page.locator('input[type="password"]')
        .fill(bddTestData.invalidLogin.password);
});

Then('the customer should see an invalid login message', async () => {
    await page.getByText(
        'An internal error has occurred and has been logged.'
    ).waitFor({
        state: 'visible',
    });

    await browser.close();
});

When('clicks the login button', async () => {
    await page.getByRole('button', { name: 'Log In' }).click();
});

Then(
    'the customer should see the account overview page',
    async () => {
        await page.getByRole('heading', {
            name: 'Accounts Overview',
        }).waitFor({
            state: 'visible',
        });

        await browser.close();
    }


);