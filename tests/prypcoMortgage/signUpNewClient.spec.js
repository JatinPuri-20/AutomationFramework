import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import helpers from "../../utils/Helpers.js";

test("signup new client flow", async ({ page }) => {
  const pm = new PageManager(page);
  const signupPage = pm.getSignupPage();
  const loginPage = pm.getLoginPage();

  await page.goto(process.env.B2C_BASE_URL);
  await page.waitForLoadState("networkidle");

  loginPage.clickSignUpNow();

  const clientSignUp = helpers.listenAPI(
    page,
    "B2C_1_instamortgage_sign-up-sign-in",
    "POST",
  );

  const userDetails = helpers.listenAPI(page, "/User/me", "GET");

  await signupPage.signup({
    givenName: faker.person.firstName(),
    surname: faker.person.lastName(),
    emailAddress: faker.internet.exampleEmail(),
    phoneNumber: `54${faker.string.numeric(7)}`,
    newPassword: "Test@1234",
    confirmNewPassword: "Test@1234",
  });

  await helpers.validateAPI(clientSignUp, 200);
  const clientData = await helpers.validateAPI(userDetails, 200, true);
  expect(clientData.data.userType).toBe("Customer");

  await expect(page).toHaveURL(/\/customer\/screening/);
});
