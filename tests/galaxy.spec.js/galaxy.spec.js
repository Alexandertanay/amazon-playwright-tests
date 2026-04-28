const { test } = require('@playwright/test');

test('Galaxy Test', async ({ page }) => {
  await page.goto('https://amazon.com');
  await page.fill('#twotabsearchtextbox', 'Galaxy');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);

  const price = await page.locator('.a-price-whole').first().textContent();
  console.log('Galaxy Price:', price);
});
