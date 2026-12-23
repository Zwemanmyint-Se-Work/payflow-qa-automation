import { test, expect } from '@playwright/test';

test('PayFlow application smoke test', async ({ page }) => {

    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/);

    console.log('PayFlow automation environment is working!');

});