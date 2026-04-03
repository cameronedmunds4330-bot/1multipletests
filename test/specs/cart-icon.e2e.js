const loginPage     = require('../pageobjects/login.page');
const inventoryPage = require('../pageobjects/inventory.page');

describe('Cart - Group 1: Cart Icon', () => {

    beforeEach(async () => { await loginPage.login(); });
    afterEach(async ()  => { await inventoryPage.resetAppState(); });

    it('should display the cart icon on the inventory page', async () => {
        await expect(inventoryPage.cartIcon).toBeDisplayed();
    });

    it('should show no badge when cart is empty on fresh login', async () => {
        await expect(inventoryPage.cartBadge).not.toBeDisplayed();
    });

    it('should navigate to cart.html when cart icon is clicked', async () => {
        await inventoryPage.goToCart();
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
    });

});