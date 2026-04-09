import{test, expect} from '@playwright/test'
import { LoginPage1 } from '../pages/LoginPage1'

test('verify the cart',async({page})=>{

    const loginpagee = new LoginPage1(page)
    await loginpagee.openApp();
    await loginpagee.login("standard_user","secret_sauce")
    const texxt = await expect(page.getByText('Swag Labs')).toBeVisible();
    console.log(texxt)
    await loginpagee.closeApp()

})