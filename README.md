<!-- ...existing code... -->

# SDET-Lean — Playwright Checkout Flow for SauceDemo

Lightweight Playwright test suite that automates the checkout flow on https://www.saucedemo.com/.

- Tests use Playwright + TypeScript.
- Page object model is implemented for maintainability.

## Quick Links (workspace)

- Project config: [playwright.config.ts](playwright.config.ts)
- Test spec: [tests/checkout.spec.ts](tests/checkout.spec.ts) (test: "Select 3 random items, assert names, and checkout")
- Page object: [`SauceDemoPage`](pages/sauceDemoPage.ts) — implementation: [pages/sauceDemoPage.ts](pages/sauceDemoPage.ts)
  - Key methods: [`SauceDemoPage.login`](pages/sauceDemoPage.ts), [`SauceDemoPage.selectRandomProducts`](pages/sauceDemoPage.ts), [`SauceDemoPage.goToCart`](pages/sauceDemoPage.ts), [`SauceDemoPage.getCartProductNames`](pages/sauceDemoPage.ts), [`SauceDemoPage.checkout`](pages/sauceDemoPage.ts), [`SauceDemoPage.finishCheckout`](pages/sauceDemoPage.ts)
- CI workflow: [.github/workflows/playwright.yml](.github/workflows/playwright.yml)
- Package manifest: [package.json](package.json)
- Ignored artifacts: [.gitignore](.gitignore)

## Prerequisites

- Node.js (recommended: LTS)
- npm (comes with Node.js)

## Install

```sh
npm ci
npx playwright install --with-deps
```

## Run tests locally

Run the full Playwright test suite:

```sh
npm test
```

Open the generated HTML report after a run:

```sh
npm run show-report
```

Or directly:

```sh
npx playwright show-report playwright-report
```

## What the test does

See [tests/checkout.spec.ts](tests/checkout.spec.ts):

1. Navigates to Sauce Demo and logs in using [`SauceDemoPage.login`](pages/sauceDemoPage.ts).
2. Selects 3 random products using [`SauceDemoPage.selectRandomProducts`](pages/sauceDemoPage.ts) and stores their names.
3. Opens the cart with [`SauceDemoPage.goToCart`](pages/sauceDemoPage.ts) and verifies there are 3 items.
4. Reads product names from the cart with [`SauceDemoPage.getCartProductNames`](pages/sauceDemoPage.ts) and asserts they match the previously selected names.
5. Completes checkout via [`SauceDemoPage.checkout`](pages/sauceDemoPage.ts) and [`SauceDemoPage.finishCheckout`](pages/sauceDemoPage.ts).

## Configuration

The Playwright settings are in [playwright.config.ts](playwright.config.ts). Adjust options like headless, retries, trace, and reporter there.

## Continuous Integration

A GitHub Actions workflow runs the tests on push and pull requests: [.github/workflows/playwright.yml](.github/workflows/playwright.yml). The workflow installs dependencies, installs browsers, runs tests, and uploads the Playwright report as an artifact.

## Project structure

- pages/ — page object(s): [pages/sauceDemoPage.ts](pages/sauceDemoPage.ts)
- tests/ — Playwright test files: [tests/checkout.spec.ts](tests/checkout.spec.ts)
- playwright.config.ts — Playwright test configuration
- package.json — scripts and devDependencies
- .github/workflows/playwright.yml — CI configuration
- playwright-report/ — generated HTML report (ignored by git)

## Useful commands

- Install deps: `npm ci`
- Run tests: `npm test`
- Show report: `npm run show-report`

<!-- ...existing code... -->
