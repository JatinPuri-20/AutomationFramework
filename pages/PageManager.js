import { SignupPage } from "./signupPage.js";

export class PageManager {
  constructor(page) {
    this.page = page;
    this.signupPage = new SignupPage(this.page);
  }

  getSignupPage() {
    return this.signupPage;
  }
}
