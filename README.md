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
# Default (dev env)
npm test

# Run against staging
ENV=staging npm test

# UI mode
npm run test:ui

# Headed / Debug
npm run test:headed
npm run test:debug

# Always-on trace run and view report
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
