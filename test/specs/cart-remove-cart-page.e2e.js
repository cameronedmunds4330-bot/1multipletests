const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');
const cartPage      = require('../pageobjects/cart.page');

describe('Cart - Group 5: Removing From Cart Page', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('should remove item when "Remove" is clicked on the cart page', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.goToCart();
        await expect(await cartPage.cartItems).toHaveLength(1);
        await cartPage.removeFirstItem();
        await expect(await cartPage.cartItems).toHaveLength(0);
    });

    it('should update badge after removing one item from cart page', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.addItemToCart(2);
        await inventoryPage.goToCart();
        await expect(cartPage.cartBadge).toHaveText('2');
        await cartPage.removeFirstItem();
        await expect(cartPage.cartBadge).toHaveText('1');
    });

    it('should hide badge after removing last item from cart page', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.goToCart();
        await expect(cartPage.cartBadge).toHaveText('1');
        await cartPage.removeFirstItem();
        await expect(cartPage.cartBadge).not.toBeDisplayed();
    });

});