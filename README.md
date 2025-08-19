# 🎭 Playwright UI Automation Framework

![Playwright Logo](./playwright-logo.png)

> **End-to-end testing framework** built with **Playwright** and **Page Object Model (POM)** for mortgage application testing across multiple environments and user roles.

## 🚀 Features

- **🌍 Multi-Environment Support**: Dev, Staging environments with automatic configuration
- **🏢 Multi-Project Testing**: Prypco Mortgage, Insta Mortgage test suites
- **📱 Page Object Model**: Clean, maintainable, and scalable test structure
- **🌐 Cross-Browser Testing**: Chrome, Mobile Safari, with Firefox/WebKit ready
- **🚀 CI/CD Ready**: GitHub Actions integration with parallel execution
- **📊 Comprehensive Reporting**: HTML reports, traces, screenshots, and videos
- **🧠 Data Generation**: Faker.js integration for realistic test data
- **⚡ Parallel Execution**: Tests run in parallel for faster execution
- **🔍 Debug Tools**: UI mode, headed mode, and trace generation
- **☁️ Salesforce Verification**: SOQL-based checks via helper utilities

## 📋 Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Git**

## ️ Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd temp-pw-mortgage-ui-automation

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## ⚙️ Environment Configuration

### Environment Files Setup

Create environment-specific `.env` files in the project root. Refer `.env.example`:

```bash
# .env.dev
B2B_BASE_URL=https://dev-b2b.example.com
B2B_EMAIL=dev-b2b@example.com
B2B_PASSWORD=dev-password
B2C_BASE_URL=https://dev-b2c.example.com

# .env.staging
B2B_BASE_URL=https://staging-b2b.example.com
B2B_EMAIL=staging-b2b@example.com
B2B_PASSWORD=staging-password
B2C_BASE_URL=https://staging-b2c.example.com
```

### Environment Selection

The framework automatically loads the correct environment:

- **Default**: `.env.dev` (when no ENV is specified)
- **Staging**: Set `ENV=staging` to use `.env.staging`
- **Fallback**: If specified env file doesn't exist, automatically falls back to `.env.dev`

## Running Tests

### 🚀 Quick Start

```bash
# Run all tests against dev environment
npm run test:dev:ci

# Run tests against staging environment
npm run test:staging:ci
```

### 🔍 Test Modes

#### **UI Mode (Interactive)**

```bash
# Dev environment in UI mode
npm run test:dev:ui

# Staging environment in UI mode
npm run test:staging:ui
```

_Perfect for debugging and test development_

#### **🖥️ Headed Mode (Visible Browser)**

```bash
# Dev environment in headed mode
npm run test:dev:headed

# Staging environment in headed mode
npm run test:staging:headed
```

_Great for watching test execution and debugging_

#### **🐛 Debug Mode**

```bash
# Debug tests (uses dev environment by default)
npm run test:debug
```

_Enables Playwright debug mode with step-by-step execution_

#### CI Mode (Headless)

```bash
# Run in CI environment (headless, with detailed logging)
npm run test:dev:ci          # All tests against dev
npm run test:staging:ci      # InstaMortgage tests against staging
```

_Optimized for continuous integration with detailed reporting_

### ️ Utility Commands

```bash
# Generate traces for debugging
npm run test:trace

# View HTML test report
npm run test:report

# Code formatting and linting
npm run lint                 # Check formatting
npm run lint:fix            # Auto-fix formatting
```

## ️ Project Structure

```
temp-pw-mortgage-ui-automation/
├── 📁 pages/                    # Page Object Models
│   ├── PageManager.js          # Central page object access
│   ├── LoginPage.js            # Login page interactions
│   ├── SignupPage.js           # Signup page interactions
│   ├── CustomerPage.js         # Customer dashboard actions
│   └── BrokerDashboardPage.js  # Broker dashboard actions
├── 📁 helpers/                  # Reusable helpers (JS, not Playwright fixtures)
│   ├── commonActions.js        # Common UI/API helper functions
│   ├── salesforceUtils.js      # Salesforce polling/query helpers
│   └── globalSetup.js          # Optional global setup hooks
├── 📁 tests/                    # Test specifications
│   ├── prypcoMortgage/         # Prypco Mortgage tests
│   └── instaMortgage/          # Insta Mortgage tests
├── 📁 test-results/             # Test artifacts (screenshots, videos, traces)
├── 📁 playwright-report/        # HTML test reports
├── 📁 .github/workflows/        # CI/CD workflows
├── playwright.config.js         # Playwright configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## Test Reports & Artifacts

### **HTML Report**

```bash
npm run test:report
```

- **Location**: `playwright-report/`
- **Features**: Test results, screenshots, traces, execution timeline
- **Retention**: Automatically generated after each test run

### **Test Results**

```bash
# Location: playwright-report/
├── screenshots/          # Failure screenshots
├── videos/              # Test execution videos
└── traces/              # Playwright traces for debugging
```

### **CI/CD Integration**

The framework is ready for GitHub Actions with:

- **Parallel execution** support across environments
- **Artifact upload** for reports and traces
- **Environment-specific** configurations
- **Matrix testing** across environments and browsers
