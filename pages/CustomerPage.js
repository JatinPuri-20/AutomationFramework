/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";

export class CustomerPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.profileDropdown = "//div[@class='layout__profile__icon']";
    this.signOutButton = "//p[contains(text(), 'Sign out')]";
  }

  async signOut() {
    await this.page.locator(this.profileDropdown).click();
    await this.page.locator(this.signOutButton).click();
    await this.page.waitForLoadState("networkidle");
  }
}
