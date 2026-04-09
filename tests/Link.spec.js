import { test ,expect} from "@playwright/test";

test('basic test', async({ page })=>{

  //  const browser = await chromium.launch()
  //  const context = await browser.newContext()
  //  const page = await context.newPage()
await page.goto('https://www.adobe.com/acrobat/free-trial-download.html?at_preview_token=mXbNfdiy9So1UdUI2xewJg&at_preview_index=1_2&at_preview_listed_activities_only=true');
// await page.pause()
await page.getByRole('link', { name: 'See all plans - Acrobat Studio' }).click();
await expect(page.locator('#choose-your-plan')).toContainText('Choose your plan.');
await page.getByRole('link', { name: 'Free trial Acrobat Studio' }).click();
await page.waitForTimeout(5000)
});

// await page.getByRole('link', { name: 'See all plans - Acrobat Studio' }).click();
// await expect(page.getByRole('heading', { name: 'Plans and pricing for Adobe' })).toBeVisible();
// await expect(page).toHaveURL('https://www.adobe.com/acrobat/pricing.html');

// await page.close()
// })
