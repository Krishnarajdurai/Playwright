# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: E2E\e2e.spec.js >> Full E2E Flow - POM
- Location: tests\E2E\e2e.spec.js:12:1

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 2
Received: undefined
```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - generic [ref=e6]:
        - generic [ref=e7]:
          - button "Open Menu" [ref=e8] [cursor=pointer]
          - img "Open Menu" [ref=e9]
        - generic [ref=e11]: Swag Labs
        - generic [ref=e14]: "2"
      - generic [ref=e16]: Your Cart
    - generic [ref=e18]:
      - generic [ref=e19]:
        - generic [ref=e20]: QTY
        - generic [ref=e21]: Description
        - generic [ref=e22]:
          - generic [ref=e23]: "1"
          - generic [ref=e24]:
            - link "Sauce Labs Fleece Jacket" [ref=e25] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e26]: Sauce Labs Fleece Jacket
            - generic [ref=e27]: It's not every day that you come across a midweight quarter-zip fleece jacket capable of handling everything from a relaxing day outdoors to a busy day at the office.
            - generic [ref=e28]:
              - generic [ref=e29]: $49.99
              - button "Remove" [ref=e30] [cursor=pointer]
        - generic [ref=e31]:
          - generic [ref=e32]: "1"
          - generic [ref=e33]:
            - link "Sauce Labs Backpack" [ref=e34] [cursor=pointer]:
              - /url: "#"
              - generic [ref=e35]: Sauce Labs Backpack
            - generic [ref=e36]: carry.allTheThings() with the sleek, streamlined Sly Pack that melds uncompromising style with unequaled laptop and tablet protection.
            - generic [ref=e37]:
              - generic [ref=e38]: $29.99
              - button "Remove" [ref=e39] [cursor=pointer]
      - generic [ref=e40]:
        - button "Go back Continue Shopping" [ref=e41] [cursor=pointer]:
          - img "Go back" [ref=e42]
          - text: Continue Shopping
        - button "Checkout" [ref=e43] [cursor=pointer]
  - contentinfo [ref=e44]:
    - list [ref=e45]:
      - listitem [ref=e46]:
        - link "Twitter" [ref=e47] [cursor=pointer]:
          - /url: https://twitter.com/saucelabs
      - listitem [ref=e48]:
        - link "Facebook" [ref=e49] [cursor=pointer]:
          - /url: https://www.facebook.com/saucelabs
      - listitem [ref=e50]:
        - link "LinkedIn" [ref=e51] [cursor=pointer]:
          - /url: https://www.linkedin.com/company/sauce-labs/
    - generic [ref=e52]: © 2026 Sauce Labs. All Rights Reserved. Terms of Service | Privacy Policy
```

# Test source

```ts
  1  | // ================= tests/e2e.spec.js =================
  2  | import { test, expect } from '@playwright/test';
  3  | import { faker } from '@faker-js/faker';
  4  | import { ENV } from '../../config/env';
  5  | import { log } from '../../utils/logger';
  6  | 
  7  | import { swagloginPage } from '../../pages/swagloginPages';
  8  | import { InventoryPage } from '../../pages/InventoryPage';
  9  | import { CartPage } from '../../pages/CartPage';
  10 | import { CheckoutPage } from '../../pages/CheckoutPage';
  11 | 
  12 | test('Full E2E Flow - POM', async ({ page }) => {
  13 | 
  14 |   log('Launch App');
  15 |   await page.goto(ENV.url);
  16 | 
  17 |   const login = new swagloginPage(page);
  18 |   const inventory = new InventoryPage(page);
  19 |   const cart = new CartPage(page);
  20 |   const checkout = new CheckoutPage(page);
  21 | 
  22 |   log('Login');
  23 |   //await login.login('standard_user', 'secret_sauce');
  24 | 
  25 | //await page.goto(ENV.url);
  26 |   await login.login(ENV.username, ENV.password);
  27 | 
  28 | 
  29 |   log('Get top 2 expensive items');
  30 |   const top2 = await inventory.getTop2ExpensiveItems();
  31 | 
  32 |   log('Add items');
  33 |   await inventory.addItems(top2);
  34 | 
  35 |   await inventory.goToCart();
  36 | 
> 37 |   expect(await cart.verifyItems()).toBe(2);
     |                                    ^ Error: expect(received).toBe(expected) // Object.is equality
  38 | 
  39 |   log('Remove cheaper item');
  40 |   await cart.removeItem(top2[1].name);
  41 | 
  42 |   await cart.checkout();
  43 | 
  44 |   log('Fill checkout');
  45 |   await checkout.fillDetails(
  46 |     faker.person.firstName(),
  47 |     faker.person.lastName(),
  48 |     faker.location.zipCode()
  49 |   );
  50 | 
  51 |   log('Validate price');
  52 |   expect(await checkout.validateTotal()).toBeTruthy();
  53 | 
  54 |   await checkout.finish();
  55 | 
  56 |   const msg = await checkout.verifySuccess();
  57 |   expect(msg).toContain('Thank you');
  58 | 
  59 |   log('Test completed');
  60 | });
```