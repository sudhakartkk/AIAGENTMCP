const { test, expect } = require('@playwright/test');

test('navigate to Rahul Shetty Academy login page', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  await expect(page).toHaveURL('https://rahulshettyacademy.com/loginpagePractise/');
  await expect(page.locator('h2')).toContainText('Login');
});
