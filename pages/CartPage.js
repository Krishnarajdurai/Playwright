// ================= pages/CartPage.js =================
export class CartPage {
  constructor(page) {
    this.page = page;
  }

  async verifyItems(count) {
    //await this.page.locator('//div[@class="cart_item"]');
    return await this.page.locator(".cart_item").count();
  }

  async removeItem(name) {
    await this.page.locator(".cart_item")
      .filter({ hasText: name })
      .locator('button')
      .click();
  }

  async checkout() {
    await this.page.click('#checkout');
  }
}