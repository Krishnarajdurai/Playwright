// ================= pages/InventoryPage.js =================
export class InventoryPage {
  constructor(page) {
    this.page = page;
  }

  async getTop2ExpensiveItems() {
    const items = await this.page.$$eval('.inventory_item', els =>
      els.map(e => ({
        name: e.querySelector('.inventory_item_name').innerText,
        price: parseFloat(e.querySelector('.inventory_item_price').innerText.replace('$',''))
      }))
    );

    items.sort((a,b)=>b.price-a.price);
    return items.slice(0,2);
  }

  async addItems(items) {
    for (let item of items) {
      await this.page.locator('.inventory_item')
        .filter({ hasText: item.name })
        .locator('button')
        .click();
    }
  }

  async goToCart() {
    await this.page.click('#shopping_cart_container');
  }
}