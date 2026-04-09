// ================= pages/CheckoutPage.js =================
export class CheckoutPage {
  constructor(page) {
    this.page = page;
  }

  async fillDetails(first, last, zip) {
    await this.page.fill('#first-name', first);
    await this.page.fill('#last-name', last);
    await this.page.fill('#postal-code', zip);
    await this.page.click('#continue');
  }

  async validateTotal() {
    const price = parseFloat(await this.page.locator('.inventory_item_price').innerText().then(t=>t.replace('$','')));
    const tax = parseFloat(await this.page.locator('.summary_tax_label').innerText().then(t=>t.replace('Tax: $','')));
    const total = parseFloat(await this.page.locator('.summary_total_label').innerText().then(t=>t.replace('Total: $','')));

    return (price + tax).toFixed(2) === total.toFixed(2);
  }

  async finish() {
    await this.page.click('#finish');
  }

  async verifySuccess() {
    return this.page.locator('.complete-header').innerText();
  }
}