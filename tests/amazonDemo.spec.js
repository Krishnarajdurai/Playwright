import{test, expect} from '@playwright/test'

test('login',async({page})=>{
    await page.goto('https://www.amazon.in/');
    await page.fill('//input[@id="twotabsearchtextbox"]','iphone');
    //await page.waitForSelector('.s-suggestion');
    await page.locator('.s-suggestion', { hasText: 'iphone air' }).first().click();
    await page.locator('.a-section.a-spacing-none._ZGFyZ_section_2lZar._ZGFyZ_flexCol_3M-dr > .a-link-normal._ZGFyZ_backgroundLink_yIkzN').first().click(); 


    await page.pause();

})