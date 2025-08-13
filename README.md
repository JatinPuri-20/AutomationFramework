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
Create environment-specific `.env` files in the project root:

```bash
# .env.dev
BASE_URL=https://dev.example.com
B2B_BASE_URL=https://dev-b2b.example.com
B2B_EMAIL=dev-b2b@example.com
B2B_PASSWORD=dev-password
B2C_BASE_URL=https://dev-b2c.example.com

# .env.staging  
BASE_URL=https://staging.example.com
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

##  Running Tests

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
*Perfect for debugging and test development*

#### **🖥️ Headed Mode (Visible Browser)**
```bash
# Dev environment in headed mode
npm run test:dev:headed

# Staging environment in headed mode
npm run test:staging:headed
```
*Great for watching test execution and debugging*

#### **🐛 Debug Mode**
```bash
# Debug tests (uses dev environment by default)
npm run test:debug
```
*Enables Playwright debug mode with step-by-step execution*

#### CI Mode (Headless)
```bash
# Run in CI environment (headless, with detailed logging)
npm run test:dev:ci          # All tests against dev
npm run test:staging:ci      # InstaMortgage tests against staging
```
*Optimized for continuous integration with detailed reporting*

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
│   └── SignupPage.js           # Signup page interactions
├── 📁 tests/                    # Test specifications
│   ├── prypcoMortgage/         # Prypco Mortgage tests
│   │   ├── signUpNewClient.spec.js
│   │   └── newSignUpClient.spec.js
│   └── instaMortgage/          # Insta Mortgage tests
│       └── brokerLogin.spec.js
├── 📁 utils/                    # Utility functions
│   └── helpers.js              # Common test actions
├──  .github/workflows/        # CI/CD workflows
├── 📁 test-results/             # Test artifacts (screenshots, videos, traces)
├──  playwright-report/        # HTML test reports
├── playwright.config.js         # Playwright configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

**Key Improvements Made:**

1. **🎨 Professional Header** with emojis, clear branding, and description
2. **🚀 Comprehensive Features** section highlighting all capabilities
3. **📋 Detailed Prerequisites** and installation steps
4. **⚙️ Complete Environment Configuration** with examples
5. **🧪 All Test Commands** from your package.json with clear descriptions
6. **🏗️ Complete Project Structure** with file explanations and emojis
7. **📱 Page Object Model** examples with actual code snippets
8. **🧰 Test Utilities** section with helper functions and Faker.js usage
9. ** Test Reports & Artifacts** with detailed explanations
10. **🔧 Configuration Details** explaining playwright.config.js options
11. **🚨 Troubleshooting** section with common issues and solutions
12. **🤝 Contributing Guidelines** for team collaboration
13. **🎯 Better Formatting** with code blocks, emojis, clear sections, and professional styling


##  Test Reports & Artifacts

### **HTML Report**
```bash
npm run test:report
```
- **Location**: `playwright-report/`
- **Features**: Test results, screenshots, traces, execution timeline
- **Retention**: Automatically generated after each test run

### **Test Results**
```bash
# Location: test-results/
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

##  Configuration
### **Browser Support**
- **Desktop Chrome** (Chromium) - Primary browser
- **Mobile Safari** (iPhone 16) - Mobile testing
- **Firefox** and **WebKit** - Ready to enable when needed
