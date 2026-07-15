website used https://www.saucedemo.com

<!-- <!-- because it has:

Login
Products
Cart
Checkout
Logout -->

node_modules

Contains every package your project uses.

Never edit this folder.

Also, never upload it to GitHub.

tests

Contains your automation scripts.

const { test, expect } = require('@playwright/test');
We are importing two important Playwright functions.

<!-- test('Login Test', async ({ page }) => {

}); --> creates a test

using fixtures
