const Page = require('./page');

class InventoryPage extends Page {
    get inventoryList()    { return $('.inventory_list'); }
    get burgerMenuBtn()    { return $('#react-burger-menu-btn'); }
    get burgerMenuWrap()   { return $('.bm-menu-wrap'); }
    get resetSidebarLink() { return $('#reset_sidebar_link'); }
    get cartIcon()         { return $('.shopping_cart_link'); }
    get cartBadge()        { return $('.shopping_cart_badge'); }
    get allInventoryItems(){ return $$('.inventory_item'); }
    get allAddButtons()    { return $$('.btn_inventory'); }

    inventoryItem(n)      { return $(`.inventory_item:nth-child(${n})`); }
    addButton(n)          { return $(`.inventory_item:nth-child(${n}) .btn_inventory`); }
    inventoryItemName(n)  { return $(`.inventory_item:nth-child(${n}) .inventory_item_name`); }

    async openMenu() {
        await this.burgerMenuBtn.click();
        await browser.waitUntil(
            async () => (await this.burgerMenuWrap.getAttribute('aria-hidden')) === 'false',
            { timeout: 3000, timeoutMsg: 'Menu did not open' }
        );
    }

    async resetAppState() {
        await this.open('inventory.html');
        await this.openMenu();
        await this.resetSidebarLink.click();
        await browser.refresh();
    }

    async goToCart() {
        await this.cartIcon.click();
    }

    async addItemToCart(n) {
        await this.addButton(n).click();
    }

    async removeItemFromInventory(n) {
        await this.addButton(n).click();
    }

    async addAllItemsToCart() {
        const btns = await this.allAddButtons;
        for (const btn of btns) {
            await btn.click();
        }
    }

    async open(path = 'inventory.html') {
        return super.open(path);
    }
}

module.exports = new InventoryPage();