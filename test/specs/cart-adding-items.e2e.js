const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');

describe('Cart - Group 2: Adding Items', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('should show badge "1" after adding one item', async () => {
        await inventoryPage.addItemToCart(1);
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    it('should change button text to "Remove" after adding an item', async () => {
        await expect(inventoryPage.addButton(1)).toHaveText('Add to cart');
        await inventoryPage.addItemToCart(1);
        await expect(inventoryPage.addButton(1)).toHaveText('Remove');
    });

    it('should update badge count correctly when 3 items are added', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.addItemToCart(2);
        await inventoryPage.addItemToCart(3);
        await expect(inventoryPage.cartBadge).toHaveText('3');
    });

    it('should show badge "6" after adding all 6 products', async () => {
        await inventoryPage.addAllItemsToCart();
        await expect(inventoryPage.cartBadge).toHaveText('6');
    });

});