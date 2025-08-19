import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import commonActions from "../../helpers/commonActions.js";
import salesforceUtils from "../../helpers/salesforceUtils.js";

test.describe
  .serial("check new client signup flow and verify client lead is created in salesforce", () => {
  const clientDetails = {
    givenName: faker.person.firstName(),
    surname: faker.person.lastName(),
    emailAddress: faker.internet.exampleEmail(),
    phoneNumber: `54${faker.string.numeric(7)}`,
    newPassword: "Test@1234",
    confirmNewPassword: "Test@1234",
  };

  test("verify able to signup new client and logout", async ({ page }) => {
    const pm = new PageManager(page);
    const signupPage = pm.getSignupPage();
    const loginPage = pm.getLoginPage();
    const customerPage = pm.getCustomerPage();

    await commonActions.navigateTo(page, process.env.B2C_BASE_URL);
    await loginPage.clickSignUpNow();
    await signupPage.verifySuccessfulSignUp({ clientDetails });
    await customerPage.signOut();
    const heading = page.getByRole("heading", {
      name: "Get pre-approved in minutes!",
    });
    await expect(heading).toBeVisible();
  });

  test("verify newly created client lead in salesforce", async () => {
    const leadDetails = await salesforceUtils.waitForLeadByEmail({
      email: clientDetails.emailAddress,
    });

    expect(leadDetails).toBeDefined();
    expect(leadDetails.Email).toEqual(clientDetails.emailAddress.toLowerCase());
    expect(leadDetails.Id).not.toBeNull();
    expect(leadDetails.Prypto_Short_Id__c).not.toBeNull();
  });
});

test("verify able to navigate login page from signup page", async ({
  page,
}) => {
  const pm = new PageManager(page);
  const signupPage = pm.getSignupPage();
  const loginPage = pm.getLoginPage();

  await commonActions.navigateTo(page, process.env.B2C_BASE_URL);
  await loginPage.clickSignUpNow();
  await signupPage.clickCancel();

  const heading = page.getByRole("heading", {
    name: "Get pre-approved in minutes!",
  });
  await expect(heading).toBeVisible();
});
