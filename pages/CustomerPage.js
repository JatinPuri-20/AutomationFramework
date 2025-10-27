/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";
import commonActions from "../helpers/commonActions.js";
export class CustomerPage {
  /** @param {Page} page */////
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.profileDropdown = "//div[@class='layout__profile__icon']";
    this.signOutButton = "//p[contains(text(), 'Sign out')]";
    this.residencyPrefix = "residencyStatus-option-";
    this.employmentPrefix = "employmentType-option-";
    this.coApplicantPrefix = "coApplicantStatus-option-";
    this.monthlyIncomeInput = "monthlyIncomes-input";
    this.getStartedNextBtn = "get-started-next-btn";
    this.profilingNextBtn = "customer-profiling-next-btn";
    this.propertyFoundBtn = "customer-profiling-radio-option-";
    this.propertyValueInput = "propertyValue";
    this.propertyLocation = "customer-profiling-select-purchaseArea";
    this.propertyLocationOptions = "purchaseArea-option-";
    this.propertyType = "customer-profiling-select-purchaseType";
    this.propertyTypeOptions = "purchaseType-option-";
  }

  async signOut() {
    await this.page.locator(this.profileDropdown).click();
    await this.page.locator(this.signOutButton).click();
    await this.page.waitForLoadState("networkidle");
  }

  async completeScreening({ screeningDetails }) {
    const userMeAPI = commonActions.listenAPI(this.page, "/User/me", "GET");

    await this.page
      .getByTestId(this.residencyPrefix + screeningDetails.residencyStatus)
      .click();
    await this.page
      .getByTestId(this.employmentPrefix + screeningDetails.employmentType)
      .click();
    await this.page
      .getByTestId(this.monthlyIncomeInput)
      .fill(String(screeningDetails.monthlyIncome));
    await this.page
      .getByTestId(this.coApplicantPrefix + screeningDetails.coApplicantStatus)
      .click();
    await this.page.getByTestId(this.getStartedNextBtn).click();

    await commonActions.validateAPI(userMeAPI, 200);
    await expect(this.page).toHaveURL(/\/customer\/profiling/);
  }

  async completeProfilingStep1({ profilingDetails }) {
    const userMeAPI = commonActions.listenAPI(this.page, "/User/me", "GET");

    await this.page
      .getByTestId(this.propertyFoundBtn + profilingDetails.propertyFound)
      .click();
    await this.page
      .getByTestId(this.propertyValueInput)
      .fill(String(profilingDetails.propertyValue));
    await this.page.getByTestId(this.propertyLocation).click();
    await this.page
      .getByTestId(
        this.propertyLocationOptions + profilingDetails.propertyLocation,
      )
      .click();
    await this.page.getByTestId(this.propertyType).click();
    await this.page
      .getByTestId(this.propertyTypeOptions + profilingDetails.propertyType)
      .click();
    await this.page.getByTestId(this.profilingNextBtn).click();

    await commonActions.validateAPI(userMeAPI, 200);
    await expect(this.page).toHaveURL(/\/customer\/profiling/);
  }
}
