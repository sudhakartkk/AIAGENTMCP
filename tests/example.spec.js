const { test, expect } = require('@playwright/test');

// test('homepage has expected title', async ({ page }) => {
//   await page.goto('https://playwright.dev/');
//   await expect(page).toHaveTitle(/Playwright/);
// });
 
test('login, add iPhone X to cart, checkout and confirm', async ({ page }) => {
  await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
  // Login
  await page.fill('#username', 'rahulshettyacademy');
  await page.fill('#password', 'learning');
  await page.click('#signInBtn');
  // Wait for navigation after login
  await page.waitForURL('**/shop');
  // Select iPhone X and add to cart
  const productName = 'iphone X';
  const products = page.locator('.card-title');
  const count = await products.count();
  for (let i = 0; i < count; i++) {
    if ((await products.nth(i).textContent()).trim() === productName) {
      await page.locator('.card-footer button').nth(i).click();
      break;
    }
  }
  // Go to cart
  await page.click('a.nav-link.btn.btn-primary');
  // Checkout
  await page.click('button.btn.btn-success');
  // Confirm product in checkout
  const checkoutProduct = await page.locator('h4.media-heading').textContent();
  expect(checkoutProduct.trim()).toBe(productName);
});
