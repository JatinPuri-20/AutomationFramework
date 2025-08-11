const helpers = require("../utils/helpers.js");

export class SignupPage {
  constructor(page) {
    this.page = page;
    this.givenName = "#givenName";
    this.surname = "#surname";
    this.emailAddress = "#email";
    this.phoneNumber = "#extension_PhoneNumber";
    this.newPassword = "#newPassword";
    this.confirmNewPassword = "#reenterPassword";
    this.createButton = 'button[type="submit"]';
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
    await helpers.clickElement(this.page, this.createButton);
    await this.page.waitForLoadState("networkidle");
    await this.page.waitForLoadState("load");
    await this.page.waitForLoadState("domcontentloaded");
  }
}
