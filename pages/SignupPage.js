/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import helpers from "../utils/Helpers.js";

const locators = {
  givenName: "#givenName",
  surname: "#surname",
  emailAddress: "#email",
  phoneNumber: "#extension_PhoneNumber",
  newPassword: "#newPassword",
  confirmNewPassword: "#reenterPassword",
  createButton: 'button[id="continue"]',
  cancelButton: 'button[id="cancel"]',
};

export class SignupPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
  }

  async cancel() {
    await this.page.locator(locators.cancelButton).click();
  }

  async signup({
    givenName,
    surname,
    emailAddress,
    phoneNumber,
    newPassword,
    confirmNewPassword,
  }) {
    await helpers.clearAndInputText(this.page, locators.givenName, givenName);
    await helpers.clearAndInputText(this.page, locators.surname, surname);
    await helpers.clearAndInputText(
      this.page,
      locators.emailAddress,
      emailAddress,
    );
    await helpers.clearAndInputText(
      this.page,
      locators.phoneNumber,
      phoneNumber,
    );
    await helpers.clearAndInputText(
      this.page,
      locators.newPassword,
      newPassword,
    );
    await helpers.clearAndInputText(
      this.page,
      locators.confirmNewPassword,
      confirmNewPassword,
    );
    await this.page.locator(locators.createButton).click();
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("load");
    await this.page.waitForLoadState("domcontentloaded");
  }
}
