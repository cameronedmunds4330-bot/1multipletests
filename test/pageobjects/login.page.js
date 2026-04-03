const Page = require('./page');

class LoginPage extends Page {
    get usernameInput() { return $('#user-name'); }
    get passwordInput() { return $('#password'); }
    get loginButton()   { return $('#login-button'); }

    async login(username = 'standard_user', password = 'secret_sauce') {
        await this.open('');
        await this.usernameInput.setValue(username);
        await this.passwordInput.setValue(password);
        await this.loginButton.click();
        await browser.waitUntil(
            async () => (await browser.getUrl()).includes('inventory.html'),
            { timeout: 5000, timeoutMsg: 'Login failed - did not reach inventory.html' }
        );
    }
}

module.exports = new LoginPage();