const { test } = require('@playwright/test');

test('iPhone Test', async ({ page }) => {
  await page.goto('https://amazon.com');
  await page.fill('#twotabsearchtextbox', 'iPhone');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(3000);

  const price = await page.locator('.a-price-whole').first().textContent();
  console.log('iPhone Price:', price);
});

