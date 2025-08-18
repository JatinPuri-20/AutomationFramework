/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";
import helpers from "../utils/Helpers.js";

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
    this.profileDropdown = "//div[@class='layout__profile__icon']";
    this.signOutButton = "//p[contains(text(), 'Sign out')]";
  }

  async clickCancel() {
    await this.page.locator(this.cancelButton).click();
  }

  async signup({ userDetails }) {
    await helpers.clearAndInputText(
      this.page,
      this.givenName,
      userDetails.givenName,
    );
    await helpers.clearAndInputText(
      this.page,
      this.surname,
      userDetails.surname,
    );
    await helpers.clearAndInputText(
      this.page,
      this.emailAddress,
      userDetails.emailAddress,
    );
    await helpers.clearAndInputText(
      this.page,
      this.phoneNumber,
      userDetails.phoneNumber,
    );
    await helpers.clearAndInputText(
      this.page,
      this.newPassword,
      userDetails.newPassword,
    );
    await helpers.clearAndInputText(
      this.page,
      this.confirmNewPassword,
      userDetails.confirmNewPassword,
    );
    await this.page.locator(this.createButton).click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("load");
    await this.page.waitForLoadState("domcontentloaded");
  }

  async signOut() {
    await this.page.locator(this.profileDropdown).click();
    await this.page.locator(this.signOutButton).click();
    await this.page.waitForLoadState("networkidle");
    const heading = this.page.getByRole("heading", {
      name: "Get pre-approved in minutes!",
    });
    await expect(heading).toBeVisible();
  }
}
