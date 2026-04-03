const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');

describe('Cart - Group 3: Removing From Inventory Page', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('should hide badge when item is removed on inventory page', async () => {
        await inventoryPage.addItemToCart(1);
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.removeItemFromInventory(1);
        await expect(inventoryPage.cartBadge).not.toBeDisplayed();
    });

    it('should reset button text to "Add to cart" after removing on inventory page', async () => {
        await inventoryPage.addItemToCart(1);
        await expect(inventoryPage.addButton(1)).toHaveText('Remove');
        await inventoryPage.removeItemFromInventory(1);
        await expect(inventoryPage.addButton(1)).toHaveText('Add to cart');
    });

    it('should decrease badge count when one item is removed on inventory page', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.addItemToCart(2);
        await expect(inventoryPage.cartBadge).toHaveText('2');
        await inventoryPage.removeItemFromInventory(1);
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

}); 