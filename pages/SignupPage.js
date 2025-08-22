/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";
import commonActions from "../helpers/commonActions.js";

export class SignupPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.givenName = "#givenName";
    this.surname = "#surname";
    this.emailAddress = "#email";
    this.phoneNumber = "#extension_PhoneNumber";
    this.newPassword = "#newPassword";
    this.confirmNewPassword = "#reenterPassword";
    this.createButton = 'button[id="continue"]';
    this.cancelButton = 'button[id="cancel"]';
  }

  async clickCancel() {
    await this.page.locator(this.cancelButton).click();
  }

  async signup({ userDetails }) {
    await commonActions.clearAndInputText(
      this.page,
      this.givenName,
      userDetails.givenName,
    );
    await commonActions.clearAndInputText(
      this.page,
      this.surname,
      userDetails.surname,
    );
    await commonActions.clearAndInputText(
      this.page,
      this.emailAddress,
      userDetails.emailAddress,
    );
    await commonActions.clearAndInputText(
      this.page,
      this.phoneNumber,
      userDetails.phoneNumber,
    );
    await commonActions.clearAndInputText(
      this.page,
      this.newPassword,
      userDetails.newPassword,
    );
    await commonActions.clearAndInputText(
      this.page,
      this.confirmNewPassword,
      userDetails.confirmNewPassword,
    );
    await this.page.locator(this.createButton).click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("load");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async verifySuccessfulSignUp({ clientDetails }) {
    const clientSignUpAPI = commonActions.listenAPI(
      this.page,
      "B2C_1_prypco_mortgage_sign-up-sign-in",
      "POST",
    );
    const userMeAPI = commonActions.listenAPI(this.page, "/User/me", "GET");
    await this.signup({ userDetails: clientDetails });

    await commonActions.validateAPI(clientSignUpAPI, 200);
    const clientData = await commonActions.validateAPI(userMeAPI, 200, true);
    expect(clientData.data.userType).toBe("Customer");
    expect(clientData.data.email).toBe(
      clientDetails.emailAddress.toLowerCase(),
    );
    expect(clientData.data.firstName).toBe(clientDetails.givenName);
    expect(clientData.data.lastName).toBe(clientDetails.surname);
    expect(clientData.data.shortId).not.toBeNull();

    await expect(this.page).toHaveURL(/\/customer\/screening/);
    return clientData.data.shortId;
  }
}
