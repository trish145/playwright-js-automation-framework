// Test scenario:

// Open SauceDemo.
// Enter:
// Username: locked_out_user
// Password: secret_sauce
// Click Login.
// Verify that the error message appears.

const loginData = require("../fixtures/loginData.json");
const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");

test("Invalid User", async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();

  await login.login(
    loginData.invalidUser.username,
    loginData.invalidUser.password,
  );

  await expect(page.locator('[data-test="error"]')).toBeVisible();
});
