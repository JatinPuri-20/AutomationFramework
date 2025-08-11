## Playwright UI Automation

End-to-end tests built with Playwright and a simple Page Object Model (POM).

### Prerequisites

- Node.js 18+ and npm

### Install

```bash
npm i
```

### Environment configuration

- The test config loads dotenv based on `ENV`:
  - `ENV=staging` → `.env.staging`
  - default → `.env.dev`
- Set at least:

```
BASE_URL=https://your-env-url
```

### Run tests

```bash
# UI mode
npm run test:dev:ui          # dev
npm run test:staging:ui      # staging (instaMortgage tests)

# Headed mode
npm run test:dev:headed      # dev
npm run test:staging:headed  # staging (instaMortgage tests)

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

- HTML report: generated automatically; open via `npm run test:report`.
- Traces/videos/screenshots: captured on first retry/failure (see `playwright.config.js`).
