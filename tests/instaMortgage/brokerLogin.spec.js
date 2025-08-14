import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import helpers from "../../utils/Helpers.js";

test("broker login and logout flow", async ({ page }) => {
  const pm = new PageManager(page);
  const loginPage = pm.getLoginPage();

  await loginPage.goto(process.env.B2B_BASE_URL);

  const brokerSignIn = helpers.listenAPI(
    page,
    "/B2C_1_instamortgage_sign_in/",
    "POST",
  );
  const brokerClientCount = helpers.listenAPI(
    page,
    "/Broker/ApplicationsCount",
    "GET",
  );
  await loginPage.login(process.env.B2B_EMAIL, process.env.B2B_PASSWORD);
  await helpers.validateAPI(brokerSignIn, 200);
  await helpers.validateAPI(brokerClientCount, 200);

  await loginPage.logout();
  await expect(
    page.getByRole("heading", { name: "Welcome back!" }),
  ).toBeVisible();
});
