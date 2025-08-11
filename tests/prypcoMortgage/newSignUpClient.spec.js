import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";

test("new client signup flow", async ({ page }) => {
  const pageManager = new PageManager(page);
  await page.goto(process.env.B2C_BASE_URL);
  await page.waitForLoadState("networkidle");
  await page.getByRole("link", { name: "Sign up now" }).click();

  const signupPage = pageManager.getSignupPage();
  await signupPage.signup({
    givenName: faker.person.firstName(),
    surname: faker.person.lastName(),
    emailAddress: faker.internet.exampleEmail(),
    phoneNumber: `54${faker.string.numeric(7)}`,
    newPassword: "Test@1234",
    confirmNewPassword: "Test@1234",
  });
  expect(page.url()).toContain("/customer/screening");
});
