import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";
import { faker } from "@faker-js/faker";
import helpers from "../../utils/Helpers.js";

test.describe.serial("verify e2e flow for creating appro case", () => {
    const newClient = {
        givenName: faker.person.firstName(),
        surname: faker.person.lastName(),
        emailAddress: faker.internet.exampleEmail(),
        phoneNumber: `54${faker.string.numeric(7)}`,
        newPassword: "Test@1234",
        confirmNewPassword: "Test@1234",
    };

    let page;

    test.beforeAll('signup new client', async ({ browser }) => {
        const context = await browser.newContext();
        page = await context.newPage();

        const pm = new PageManager(page);
        const loginPage = pm.getLoginPage();
        const signupPage = pm.getSignupPage();

        await page.goto(process.env.B2C_BASE_URL);
        await page.waitForLoadState("networkidle");
        await loginPage.clickSignUpNow();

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

        await expect(page).toHaveURL(/\/customer\/screening/);
    });

    test("complete customer screening", async () => {
        const pm = new PageManager(page);
        const customerPage = pm.getCustomerPage();
        await expect(page.locator("//p[contains(text(), 'Unlock your best mortgage offers')]")).toBeVisible();
    });

    test("complete customer profiling", async () => {
    });
});
