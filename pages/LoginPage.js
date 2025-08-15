/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */
export class LoginPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.emailInput = this.page.getByRole("textbox", { name: "Email Address" });
    this.passwordInput = this.page.getByRole("textbox", { name: "Password" });
    this.signInButton = this.page.getByRole("button", { name: "Sign in" });
  }

  async goto(url) {
    await this.page.goto(url);
    await this.page.waitForLoadState("networkidle");
  }

  async clickSignUpNow() {
    await this.page.getByRole("link", { name: "Sign up now" }).click();
  }

  async login(email, password) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.signInButton.click();
    await this.page.waitForLoadState("networkidle");
  }

  async logout() {
    await this.page.locator("svg").first().click();
    await this.page
      .getByRole("paragraph")
      .filter({ hasText: "Log out" })
      .click();
    await this.page.waitForLoadState("networkidle");
  }
}
