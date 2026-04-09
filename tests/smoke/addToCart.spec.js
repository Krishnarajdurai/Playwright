// tests/smoke/addToCart.spec.js
import { test, expect } from '@playwright/test';
import { swagloginPage } from '../../pages/swagloginPages';
import { InventoryPage } from '../../pages/InventoryPage';
import { ENV } from '../../config/env';

test('Smoke - Add to Cart Flow', async ({ page }) => {

  const login = new swagloginPage(page);
  const inventory = new InventoryPage(page);

  await page.goto(ENV.url);
  await login.login(ENV.username, ENV.password);

  const items = await inventory.getProducts();
  items.sort((a,b)=>b.price-a.price);

  const top2 = items.slice(0,2);

  for (let item of top2) {
    await page.locator('.inventory_item')
      .filter({ hasText: item.name })
      .locator('button')
      .click();
  }

  await page.click('.shopping_cart_link');
  await expect(page.locator('.cart_item')).toHaveCount(2);
});