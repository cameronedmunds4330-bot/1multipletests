const loginPage = require('../pageobjects/login.page.js');

describe('Hamburger Menu - 100% Coverage', () => {

    beforeEach(async () => {
        await loginPage.login();
    });


    it('should display the hamburger button on the inventory page', async () => {
        const menuBtn = await $('#react-burger-menu-btn');
        await expect(menuBtn).toBeDisplayed();
    });


    it('should start with the menu closed before clicking', async () => {
        const menuWrap = await $('.bm-menu-wrap');
        await expect(menuWrap).toHaveAttr('aria-hidden', 'true');
    });

    it('should open the menu when hamburger button is clicked', async () => {
        const menuWrap = await $('.bm-menu-wrap');
        await $('#react-burger-menu-btn').click();
        await expect(menuWrap).toHaveAttr('aria-hidden', 'false');
    });

    it('should show all 4 links when the menu is open', async () => {
        await $('#react-burger-menu-btn').click();
        await expect($('#inventory_sidebar_link')).toBeDisplayed();
        await expect($('#about_sidebar_link')).toBeDisplayed();
        await expect($('#logout_sidebar_link')).toBeDisplayed();
        await expect($('#reset_sidebar_link')).toBeDisplayed();
    });

    // ── CLOSE ────────────────────────────────────────────────────

    it('should close the menu when the X button is clicked', async () => {
        const menuWrap = await $('.bm-menu-wrap');
        await $('#react-burger-menu-btn').click();
        await expect(menuWrap).toHaveAttr('aria-hidden', 'false');
        await $('#react-burger-cross-btn').click();
        await expect(menuWrap).toHaveAttr('aria-hidden', 'true');
    });

    // ── ALL ITEMS ────────────────────────────────────────────────

    it('All Items should return to inventory page from cart page', async () => {
        await browser.url('https://www.saucedemo.com/cart.html');
        await expect(browser).toHaveUrl(expect.stringContaining('cart.html'));
        await $('#react-burger-menu-btn').click();
        await $('#inventory_sidebar_link').click();
        await expect(browser).toHaveUrl(expect.stringContaining('inventory.html'));
        await expect($('.inventory_list')).toBeDisplayed();
    });

    it('All Items should show all 6 products on the inventory page', async () => {
        await $('#react-burger-menu-btn').click();
        await $('#inventory_sidebar_link').click();
        const items = await $$('.inventory_item');
        expect(items.length).toBe(6);
    });

    // ── ABOUT ────────────────────────────────────────────────────

    it('About link should have the correct href pointing to saucelabs.com', async () => {
        await $('#react-burger-menu-btn').click();
        const aboutLink = await $('#about_sidebar_link');
        await expect(aboutLink).toHaveAttr('href', 'https://saucelabs.com/');
    });

    // ── LOGOUT ───────────────────────────────────────────────────

    it('Logout should redirect to the login page', async () => {
        await $('#react-burger-menu-btn').click();
        await $('#logout_sidebar_link').click();
        await expect(browser).toHaveUrl('https://www.saucedemo.com/');
        await expect($('#login-button')).toBeDisplayed();
    });

    it('should block direct access to inventory after logout', async () => {
        await $('#react-burger-menu-btn').click();
        await $('#logout_sidebar_link').click();
        await browser.url('https://www.saucedemo.com/inventory.html');
        await expect(browser).toHaveUrl('https://www.saucedemo.com/');
        await expect($('#login-button')).toBeDisplayed();
    });

    // ── RESET APP STATE ──────────────────────────────────────────

    it('Reset App State should remove the cart badge', async () => {
        await $('.inventory_item:nth-child(1) .btn_inventory').click();
        await expect($('.shopping_cart_badge')).toHaveText('1');
        await $('#react-burger-menu-btn').click();
        await $('#reset_sidebar_link').click();
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });

    it('Reset App State should clear badge when all 6 items were added', async () => {
        const allBtns = await $$('.btn_inventory');
        for (const btn of allBtns) {
            await btn.click();
        }
        await expect($('.shopping_cart_badge')).toHaveText('6');
        await $('#react-burger-menu-btn').click();
        await $('#reset_sidebar_link').click();
        await expect($('.shopping_cart_badge')).not.toBeDisplayed();
    });

    it('[KNOWN BUG] Reset App State clears badge but button stays as Remove', async () => {

        const firstBtn = await $('.inventory_item:nth-child(1) .btn_inventory');

        await firstBtn.click();
        await expect(firstBtn).toHaveText('Remove');
        await expect($('.shopping_cart_badge')).toHaveText('1');

        await $('#react-burger-menu-btn').click();
        await $('#reset_sidebar_link').click();

        await expect($('.shopping_cart_badge')).not.toBeDisplayed();

        await expect(firstBtn).toHaveText('Remove');

        await $('.shopping_cart_link').click();
        const cartItems = await $$('.cart_item');
        expect(cartItems.length).toBe(0);
    });

}); 