import { SignupPage } from "./SignupPage.js";
import { LoginPage } from "./LoginPage.js";
import { CustomerPage } from "./CustomerPage.js";
import { BrokerDashboardPage } from "./BrokerDashboardPage.js";

export class PageManager {
  constructor(page) {
    this.page = page;
    this.signupPage = new SignupPage(this.page);
    this.loginPage = new LoginPage(this.page);
    this.customerPage = new CustomerPage(this.page);
    this.brokerDashboardPage = new BrokerDashboardPage(this.page);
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

  getBrokerDashboardPage() {
    return this.brokerDashboardPage;
  }
}
