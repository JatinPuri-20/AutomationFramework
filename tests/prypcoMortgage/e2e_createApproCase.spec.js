import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import commonActions from "../../helpers/commonActions.js";
import salesforceUtils from "../../helpers/salesforceUtils.js";

test.describe.serial("verify e2e flow for creating appro case", () => {
  let page, prypcoShortId;

  const clientDetails = {
    givenName: faker.person.firstName(),
    surname: faker.person.lastName(),
    emailAddress: faker.internet.exampleEmail(),
    phoneNumber: `54${faker.string.numeric(7)}`,
    newPassword: "Test@1234",
    confirmNewPassword: "Test@1234",
  };

  const screeningDetails = {
    residencyStatus: "uae_resident",
    employmentType: "salaried",
    monthlyIncome: faker.helpers.rangeToNumber({ min: 20000, max: 50000 }),
    coApplicantStatus: "single_application",
  };

  const profilingDetails = {
    propertyFound: true,
    propertyValue: faker.helpers.rangeToNumber({
      min: 1000000,
      max: 5000000,
    }),
    propertyLocation: "dubai",
    propertyType: "primary",
  };

  test("verify able to successfully signup new client", async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();
    const pm = new PageManager(page);
    const loginPage = pm.getLoginPage();
    const signupPage = pm.getSignupPage();

    await commonActions.navigateTo(page, process.env.B2C_BASE_URL);
    await loginPage.clickSignUpNow();
    prypcoShortId = await signupPage.verifySuccessfulSignUp({ clientDetails });
  });

  test("verify newly created client lead is successfully created in salesforce", async () => {
    const leadDetails = await salesforceUtils.waitForLeadByShortId({
      shortId: prypcoShortId,
      maxRetries: 5,
    });

    expect(leadDetails).toBeDefined();
    expect(leadDetails.Email).toEqual(clientDetails.emailAddress.toLowerCase());
    expect(leadDetails.Id).not.toBeNull();
    expect(leadDetails.Prypto_Short_Id__c).not.toBeNull();
  });

  test("verify user successfully completes screening", async () => {
    const pm = new PageManager(page);
    const customerPage = pm.getCustomerPage();
    await customerPage.completeScreening({ screeningDetails });
  });

  test("verify user successfully completes profiling - step 1", async () => {
    const pm = new PageManager(page);
    const customerPage = pm.getCustomerPage();
    await customerPage.completeProfilingStep1({ profilingDetails });
  });
});
