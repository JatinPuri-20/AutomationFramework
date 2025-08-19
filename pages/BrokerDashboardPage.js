/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

export class BrokerDashboardPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.profileDropdown = "broker-dashboard-profile";
    this.myProfileButton = "broker-dashboard-menu-my-profile";
    this.logoutButton = "broker-dashboard-menu-logout";
  }

  async logout() {
    await this.page.getByTestId(this.profileDropdown).click();
    await this.page.getByTestId(this.logoutButton).click();
    await this.page.waitForLoadState("networkidle");
  }
}
