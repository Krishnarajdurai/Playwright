import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  try{
  await page.goto('https://www.flipkart.com/');

  await page.getByRole('textbox', { name: 'Search for Products, Brands' }).fill('iphone 16');
    await page.keyboard.press('Enter')

  //await page.getByRole('link', { name: 'iphone 16 in Mobiles' }).click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link', { name: 'Apple iPhone 16 (White, 256 GB) Add to Compare Apple iPhone 16 (White, 256 GB)' }).click();
  const page1 = await page1Promise;
  //await page1.getByRole('button',{name: 'Add to cart'}).click();
  await page1.click('._9Wy27C');
  //await expect(page1.getByText('Login')).toBeVisible()
  await page1.click('.UL9nZx')
  await page1.fill("input[type='text']",8148563688,3000)
  await page1.getByText('Request OTP').click()
  await expect(page1.getByRole('button', { name: 'CONTINUE' })).toBeVisible();


  await page1.screenshot({ path: '.snap/test-pass.png', fullPage: true });
  }
  catch{
       // Take screenshot on failure
    // await page.screenshot({ path: '.snap/error-screenshot.png', fullPage: true });
    // throw e;
  }
});