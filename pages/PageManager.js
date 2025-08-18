import { SignupPage } from "./SignupPage.js";
import { LoginPage } from "./LoginPage.js";
import { CustomerPage } from "./CustomerPage.js";

export class PageManager {
  constructor(page) {
    this.page = page;
    this.signupPage = new SignupPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.customerPage = new CustomerPage(this.page);
  }

  getSignupPage() {
    return this.signupPage;
  }

  getLoginPage() {
    return this.loginPage;
  }

  getCustomerPage() {
    return this.customerPage;
  }
}
