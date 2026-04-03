const Page = require('./page');

class CartPage extends Page {
    get cartItems()        { return $$('.cart_item'); }
    get checkoutBtn()      { return $('#checkout'); }
    get continueShoppingBtn() { return $('#continue-shopping'); }
    get cartBadge()        { return $('.shopping_cart_badge'); }
    get firstCartItemName(){ return $('.cart_item .inventory_item_name'); }
    get firstCartQty()     { return $('.cart_quantity'); }
    get firstCartItemBtn() { return $('.cart_item button'); }

    async clickCheckout() {
        await this.checkoutBtn.click();
    }

    async clickContinueShopping() {
        await this.continueShoppingBtn.click();
    }

    async removeFirstItem() {
        await this.firstCartItemBtn.click();
    }
}

module.exports = new CartPage();