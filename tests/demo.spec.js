import { test ,expect} from "@playwright/test";

test('basic test', async({ page })=>{

  //  const browser = await chromium.launch()
  //  const context = await browser.newContext()
  //  const page = await context.newPage()

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  // Enter the username
  await page.getByPlaceholder('username').fill('Admin');

  // Enter the password
  await page.getByPlaceholder('password').fill('admin123');

  // Click login
  await page.click('button[type="submit"]');

  // Validate dashboard
  await expect(page.getByText('Upgrade')).toBeVisible();

  // Click Directory
  await page1.click('text=Directory');

  // Validate Directory page
  await expect(page1.getByText('Employee Name')).toBeVisible();

  await browser.close();


})