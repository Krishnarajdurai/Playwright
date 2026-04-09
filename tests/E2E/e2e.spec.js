// ================= tests/e2e.spec.js =================
import { test, expect } from '@playwright/test';
import { faker } from '@faker-js/faker';
import { ENV } from '../../config/env';
import { log } from '../../utils/logger';

import { swagloginPage } from '../../pages/swagloginPages';
import { InventoryPage } from '../../pages/InventoryPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';

test('Full E2E Flow - POM', async ({ page }) => {

  log('Launch App');
  await page.goto(ENV.url);

  const login = new swagloginPage(page);
  const inventory = new InventoryPage(page);
  const cart = new CartPage(page);
  const checkout = new CheckoutPage(page);

  log('Login');
  //await login.login('standard_user', 'secret_sauce');

//await page.goto(ENV.url);
  await login.login(ENV.username, ENV.password);


  log('Get top 2 expensive items');
  const top2 = await inventory.getTop2ExpensiveItems();

  log('Add items');
  await inventory.addItems(top2);

  await inventory.goToCart();

  expect(await cart.verifyItems()).toBe(2);

  log('Remove cheaper item');
  await cart.removeItem(top2[1].name);

  await cart.checkout();

  log('Fill checkout');
  await checkout.fillDetails(
    faker.person.firstName(),
    faker.person.lastName(),
    faker.location.zipCode()
  );

  log('Validate price');
  expect(await checkout.validateTotal()).toBeTruthy();
  await page.pause();

  await checkout.finish();



  const msg = await checkout.verifySuccess();
  expect(msg).toContain('Thank you');

  log('Test completed');

 

  await page.close();
});