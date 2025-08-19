/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";
import commonActions from "../helpers/commonActions";
export class CustomerPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
    this.profileDropdown = "//div[@class='layout__profile__icon']";
    this.signOutButton = "//p[contains(text(), 'Sign out')]";
    this.uaeResidentBtn = "residencyStatus-option-uae_resident";
    this.salariedBtn = "employmentType-option-salaried";
    this.monthlyIncomeInput = '[data-testid="monthlyIncomes-input"] input';
    this.singleApplicant = "coApplicantStatus-option-single_application";
    this.customerScreenNextBtn = "get-started-next-btn";
    this.customerProfileNextBtn = "customer-profiling-next-btn";
    this.propertyFoundBtn = "customer-profiling-radio-option-true";
    this.propertyValueInput =
      '[data-testid="customer-profiling-input-propertyValue"] input';
    this.propertyLocation = "customer-profiling-select-purchaseArea";
    this.propertyType = "customer-profiling-select-purchaseType";
  }

  async signOut() {
    await this.page.locator(this.profileDropdown).click();
    await this.page.locator(this.signOutButton).click();
    await this.page.waitForLoadState("networkidle");
  }

  async fillCustomerScreening() {
    const userMeAPI = commonActions.listenAPI(this.page, "/User/me", "GET");
    await this.page.getByTestId(this.uaeResidentBtn).click();
    await this.page.getByTestId(this.salariedBtn).click();
    await this.page.locator(this.monthlyIncomeInput).fill("45333");
    await this.page.getByTestId(this.singleApplicant).click();
    await this.page.getByTestId(this.customerScreenNextBtn).click();
    await commonActions.validateAPI(userMeAPI, 200);
    await expect(this.page).toHaveURL(/\/customer\/profiling/);
  }

  async fillCustomerProfiling() {
    const userMeAPI = commonActions.listenAPI(this.page, "/User/me", "GET");
    await this.page.getByTestId(this.propertyFoundBtn).click();
    await this.page.locator(this.propertyValueInput).fill("12345333");
    await this.page.getByTestId(this.propertyLocation).click();
    await this.page.getByTestId("-option-1").click();
    await this.page.getByTestId(this.propertyType).click();
    await this.page.getByTestId("-option-1").click();
    await this.page.getByTestId(this.customerProfileNextBtn).click();
    await commonActions.validateAPI(userMeAPI, 200);
    await expect(this.page).toHaveURL(/\/customer\/profiling\/external/);
  }
}
