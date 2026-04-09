// @ts-check
import { test, expect } from '@playwright/test';

test('OrangeHRM Login', async ({ page }) => {
await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')

  // Enter the username
await page.getByPlaceholder('username').fill('Admin')

// Enter the password
await page.getByPlaceholder('password').fill('admin123')

// click the sign-up
await page.click('button[type="submit"]')
~
//Check the expect value
await expect(page.getByText('Upgrade')).toBeVisible();

// click the directory

await page.click('text=Directory');

//Check the expect value
await expect(page.getByText('Employee Name')).toBeVisible();


});
