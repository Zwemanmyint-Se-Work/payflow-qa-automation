
import { test, expect } from '@playwright/test';

test.describe('ParaBank Login Page', () => {

  test.beforeEach(async ({ page }) => {
    await page.goto(
      'https://parabank.parasoft.com/parabank/index.htm'
    );
  });

  test('TC001 - Login page should load', async ({ page }) => {
    await expect(page).toHaveTitle(/ParaBank/);
    await expect(
      page.getByText('Customer Login')
    ).toBeVisible();
  });

  test('TC002 - Username field should be visible', async ({ page }) => {
    await expect(
      page.getByLabel('Username')
    ).toBeVisible();
  });

  test('TC003 - Password field should be visible', async ({ page }) => {
    await expect(
      page.getByLabel('Password')
    ).toBeVisible();
  });

});
