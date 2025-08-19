/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */
export class LoginPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.emailInput = "#email";
    this.passwordInput = "#password";
    this.signInButton = "#next";
    this.signUpNowButton = "#createAccount";
  }

  async clickSignUpNow() {
    await this.page.locator(this.signUpNowButton).click();
  }

  async login(email, password) {
    await this.page.locator(this.emailInput).fill(email);
    await this.page.locator(this.passwordInput).fill(password);
    await this.page.locator(this.signInButton).click();
    await this.page.waitForLoadState("networkidle");
  }
}
