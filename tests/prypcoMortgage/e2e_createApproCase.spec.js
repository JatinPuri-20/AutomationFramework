import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import commonActions from "../../helpers/commonActions.js";

test.describe.serial("verify e2e flow for creating appro case", () => {
  const clientDetails = {
    givenName: faker.person.firstName(),
    surname: faker.person.lastName(),
    emailAddress: faker.internet.exampleEmail(),
    phoneNumber: `54${faker.string.numeric(7)}`,
    newPassword: "Test@1234",
    confirmNewPassword: "Test@1234",
  };
  let page;

  test.beforeAll("signup new client", async ({ browser }) => {
    const context = await browser.newContext();
    page = await context.newPage();

    const pm = new PageManager(page);
    const loginPage = pm.getLoginPage();
    const signupPage = pm.getSignupPage();

    await commonActions.navigateTo(page, process.env.B2C_BASE_URL);
    await loginPage.clickSignUpNow();
    await signupPage.verifySuccessfulSignUp({ clientDetails });
  });

  test("verify complete customer screening", async () => {
    const pm = new PageManager(page);
    const customerPage = pm.getCustomerPage();
    await expect(
      page.locator("//p[contains(text(), 'Unlock your best mortgage offers')]"),
    ).toBeVisible();
    await customerPage.fillCustomerScreening();
  });

  test("verify complete customer profiling", async () => {
    const pm = new PageManager(page);
    const customerPage = pm.getCustomerPage();
    await expect(
      page.locator("//p[contains(text(), 'Get closer to your pre-approval')]"),
    ).toBeVisible();
    await customerPage.fillCustomerProfiling();
  });
});
