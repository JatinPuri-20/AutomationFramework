/** @typedef {import('@playwright/test').Page} Page */
/** @typedef {import('@playwright/test').Locator} Locator */

import { expect } from "@playwright/test";
import helpers from "../utils/Helpers.js";

export class CustomerPage {
  /** @param {Page} page */
  constructor(page) {
    /** @type {Page} */
    this.page = page;
  }
}
