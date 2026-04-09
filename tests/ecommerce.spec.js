const { test, expect } = require('@playwright/test');
const LoginPage = require('../pages/LoginPage');

test('User can login with valid credentials', async ({ page }) => {
  const loginPage = new LoginPage(page);

  await loginPage.gotoLogin();
  await loginPage.login('Krish', 'Krish@22');

  // Optional: validate a dashboard element
  await expect(page.locator('h1')).toHaveText(/Welcome/i);
});
