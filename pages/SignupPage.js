/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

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
  }

  async cancel() {
    await this.page.locator(this.cancelButton).click();
  }

  async signup({
    givenName,
    surname,
    emailAddress,
    phoneNumber,
    newPassword,
    confirmNewPassword,
  }) {
    await helpers.clearAndInputText(this.page, this.givenName, givenName);
    await helpers.clearAndInputText(this.page, this.surname, surname);
    await helpers.clearAndInputText(this.page, this.emailAddress, emailAddress);
    await helpers.clearAndInputText(this.page, this.phoneNumber, phoneNumber);
    await helpers.clearAndInputText(this.page, this.newPassword, newPassword);
    await helpers.clearAndInputText(
      this.page,
      this.confirmNewPassword,
      confirmNewPassword,
    );
    await this.page.locator(this.createButton).click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("load");
    await this.page.waitForLoadState("domcontentloaded");
  }
}
