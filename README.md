## Playwright UI Automation
![alt text](./playwright-logo.png)

End-to-end tests built with Playwright and a simple Page Object Model (POM).

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
npm i
```

### Environment configuration

- Refer .env.example file
- Create .env file for each environment
- The test config loads dotenv based on `ENV`:
  - For Staging → `.env.staging`
  - For Dev → `.env.dev`

### Run tests

```bash
# UI mode
npm run test:dev:ui          
npm run test:staging:ui      

# Headed mode
npm run test:dev:headed      
npm run test:staging:headed 

# Debug (dev by default)
npm run test:debug

# CI
npm run test:dev:ci
npm run test:staging:ci

# Traces and report
npm run test:trace
npm run test:report
```

### Project structure

```
pages/
  PageManager.js        # central access to page objects
  SignupPage.js         # example page object
tests/
  prypcoMortgage/
    newSignUpClient.spec.js
utils/
  helpers.js            # common actions (click, fill, etc.)
playwright.config.js    # config, devices, env loading
```

### Reports, traces, videos

- HTML report: Generated automatically; open via `npm run test:report`.
- Traces/videos/screenshots: check folders `playwright-report` and `test-results`