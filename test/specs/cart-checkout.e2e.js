const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');
const cartPage      = require('../pageobjects/cart.page');

describe('Cart - Group 7: Checkout', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('Checkout button should be visible on the cart page', async () => {
        await inventoryPage.goToCart();
        await expect(cartPage.checkoutBtn).toBeDisplayed();
    });

    it('Checkout button should navigate to checkout-step-one.html', async () => {
        await inventoryPage.addItemToCart(1);
        await inventoryPage.goToCart();
        await cartPage.clickCheckout();
        await expect(browser).toHaveUrl(expect.stringContaining('checkout-step-one.html'));
    });

});