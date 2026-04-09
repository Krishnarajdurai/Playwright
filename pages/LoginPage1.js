const {test, expect} = require('@playwright/test');
export class LoginPage1{
    constructor(page){
        this.page = page;
        this.userName= page.locator('//input[@id="user-name"]');
        this.passWord= page.locator('#password');
        this.logIn=page.locator('#login-button');
    }
async openApp(){
    await this.page.goto("https://www.saucedemo.com/")
}    

async login(user, pass){
    await this.userName.fill(user)
    await this.passWord.fill(pass)
    await this.logIn.click()
}
async closeApp(){
    await this.page.close();

}

}