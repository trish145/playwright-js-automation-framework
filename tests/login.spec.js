// const { test, expect } = require("@playwright/test");

// test("Verify SauceDemo Login Page Title", async ({ page }) => {
//   await page.goto("https://www.saucedemo.com");

//   await expect(page).toHaveTitle("Swag Labs");
// });

// Create a login test

// const { test, expect } = require("@playwright/test");

// test("Valid Login", async ({ page }) => {
//   await page.goto("https://www.saucedemo.com");

//   await page.locator("#user-name").fill("standard_user");

//   await page.locator("#password").fill("secret_sauce");

//   await page.locator("#login-button").click();

//   await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
// });

// Create Your First Page Object
const loginData = require("../fixtures/loginData.json"); //using fixtures It imports the JSON file.
const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");

test("Valid Login", async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();

  await login.login(loginData.validUser.username, loginData.validUser.password); //fixtures  the values came from a file instead of being typed directly into the test.
  //await login.login("standard_user", "secret_sauce");

  await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
});
