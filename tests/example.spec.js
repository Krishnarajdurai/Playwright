// @ts-check
// --
import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {

  await page.goto('https://www.flipkart.com/')

   // Optional: make it literally fullscreen
  await page.keyboard.press('F11');

  await page.fill('.Pke_EE','iphone16')
  await page.keyboard.press('Enter')
    // Validate page title or search result text
  //await expect(page).toHaveTitle(/Iphone/i);

  // Optional: log first product name
  const firstProduct = await page.textContent('div.KzDlHZ');
  console.log('First Product:', firstProduct);
  await page.close()







});
