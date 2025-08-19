import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import helpers from "../../utils/Helpers.js";
import * as sf from "@kalpeshchilka/salesforce-api-wrapper/src";

test.describe.skip("verify all signup pages flows", () => {
  test("verify able to signup new client and logout", async ({ page }) => {
    const newClient = {
      givenName: faker.person.firstName(),
      surname: faker.person.lastName(),
      emailAddress: faker.internet.exampleEmail(),
      phoneNumber: `54${faker.string.numeric(7)}`,
      newPassword: "Test@1234",
      confirmNewPassword: "Test@1234",
    };

    const pm = new PageManager(page);
    const signupPage = pm.getSignupPage();
    const loginPage = pm.getLoginPage();

    await page.goto(process.env.B2C_BASE_URL);
    await page.waitForLoadState("networkidle");
    loginPage.clickSignUpNow();

    const clientSignUpAPI = helpers.listenAPI(
      page,
      "B2C_1_instamortgage_sign-up-sign-in",
      "POST",
    );
    const userDetailsAPI = helpers.listenAPI(page, "/User/me", "GET");

    await signupPage.signup({ userDetails: newClient });
    await helpers.validateAPI(clientSignUpAPI, 200);
    const clientData = await helpers.validateAPI(userDetailsAPI, 200, true);
    expect(clientData.data.userType).toBe("Customer");
    expect(clientData.data.email).toBe(newClient.emailAddress.toLowerCase());
    expect(clientData.data.firstName).toBe(newClient.givenName);
    expect(clientData.data.lastName).toBe(newClient.surname);

    await expect(page).toHaveURL(/\/customer\/screening/);
    await signupPage.signOut();
  });

  test("verify able to navigate login page from signup page", async ({
    page,
  }) => {
    const pm = new PageManager(page);
    const signupPage = pm.getSignupPage();
    const loginPage = pm.getLoginPage();

    await page.goto(process.env.B2C_BASE_URL);
    await page.waitForLoadState("networkidle");
    await loginPage.clickSignUpNow();
    await signupPage.clickCancel();

    const heading = page.getByRole("heading", {
      name: "Get pre-approved in minutes!",
    });
    await expect(heading).toBeVisible();

    const sfToken = await sf.getAccessToken();
    const leadRes = await sf.getRecord({
      token: sfToken,
      objectType: "Lead",
      recordId: "00QFV000006SAVf",
    });
    console.log("Lead response- " + JSON.stringify(leadRes, null, 2));
  });
});
