const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');
const cartPage      = require('../pageobjects/cart.page');

describe('Cart - Group 6: Continue Shopping', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('Continue Shopping should return to the inventory page', async () => {
        await inventoryPage.goToCart();
        await cartPage.clickContinueShopping();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
        await expect(inventoryPage.inventoryList).toBeDisplayed();
    });

    it('should preserve cart badge of "1" after clicking Continue Shopping', async () => {
        await inventoryPage.addItemToCart(1);
        await expect(inventoryPage.cartBadge).toHaveText('1');
        await inventoryPage.goToCart();
        await cartPage.clickContinueShopping();
        await expect(inventoryPage.cartBadge).toHaveText('1');
    });

    it('should show all 6 products after returning via Continue Shopping', async () => {
        await inventoryPage.goToCart();
        await cartPage.clickContinueShopping();
        await expect(await inventoryPage.allInventoryItems).toHaveLength(6);
    });

});