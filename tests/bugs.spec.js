const { test, expect } = require('@playwright/test');

test('Filtro de produtos', async ({ page }) => {

  await page.goto('https://www.saucedemo.com');

  await page.fill('#user-name', 'problem_user');

  await page.fill('#password', 'secret_sauce');

  await page.click('#login-button');

  await page.locator('[data-test="product-sort-container"]').selectOption('lohi');

  await expect(page.locator('.inventory_item_name').first()).toHaveText('Sauce Labs Onesie');

});