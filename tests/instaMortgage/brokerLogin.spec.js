import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import commonActions from "../../helpers/commonActions.js";

test("broker login and logout flow", async ({ page }) => {
  const pm = new PageManager(page);
  const loginPage = pm.getLoginPage();
  const brokerDashboardPage = pm.getBrokerDashboardPage();

  await commonActions.navigateTo(page, process.env.B2B_BASE_URL);

  const brokerSignIn = commonActions.listenAPI(
    page,
    "/B2C_1_instamortgage_sign_in/",
    "POST",
  );
  const brokerClientCount = commonActions.listenAPI(
    page,
    "/Broker/ApplicationsCount",
    "GET",
  );
  await loginPage.login(process.env.B2B_EMAIL, process.env.B2B_PASSWORD);
  await commonActions.validateAPI(brokerSignIn, 200);
  await commonActions.validateAPI(brokerClientCount, 200);

  await brokerDashboardPage.logout();
  await expect(
    page.getByRole("heading", { name: "Welcome back!" }),
  ).toBeVisible();
});
