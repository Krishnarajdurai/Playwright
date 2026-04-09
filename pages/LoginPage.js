const { expect } = require('@playwright/test');

class LoginPage {
  constructor(page) {
    this.page = page;
  }

  async gotoLogin() {
    await this.page.goto('/login');          // relative path (baseURL is in config)
    await expect(this.page).toHaveTitle(/Login/);
  }

  async login(user, pass) {
    await this.username.fill('#username',user);
    await this.password.fill('#password' , pass);
    await this.loginBtn.click('button', { name: 'Login'});
    await expect(this.page).toHaveURL(/dashboard/);
  }
}

module.exports = LoginPage;
