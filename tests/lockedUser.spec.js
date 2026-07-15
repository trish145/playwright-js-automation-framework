const loginData = require("../fixtures/loginData.json");
const { test, expect } = require("@playwright/test");
const LoginPage = require("../pages/LoginPage");

test("Locked User", async ({ page }) => {
  const login = new LoginPage(page);

  await login.open();

  await login.login(
    loginData.lockedUser.username,
    loginData.lockedUser.password,
  );

  await expect(page.locator('[data-test="error"]')).toContainText("locked out"); //asertion
});
