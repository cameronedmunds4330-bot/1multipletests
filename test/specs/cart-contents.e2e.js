const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');
const cartPage      = require('../pageobjects/cart.page');

describe('Cart - Group 4: Cart Page Contents', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('should show empty cart page when no items were added', async () => {
        await inventoryPage.goToCart();
        await expect(await cartPage.cartItems).toHaveLength(0);
    });

    it('should show correct item name in cart matching inventory', async () => {
        const inventoryName = await inventoryPage.inventoryItemName(1).getText();
        await inventoryPage.addItemToCart(1);
        await inventoryPage.goToCart();
        await expect(cartPage.firstCartItemName).toHaveText(inventoryName);
    });

    it('should show quantity of "1" for each item in the cart', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.goToCart();
        await expect(cartPage.firstCartQty).toHaveText('1');
    });

    it('should show exactly 3 items in cart after adding 3 products', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.addItemToCart(2);
        await inventoryPage.addItemToCart(3);
        await inventoryPage.goToCart();
        await expect(await cartPage.cartItems).toHaveLength(3);
    });

});