# Playwright E2E Demo

![Playwright Tests](https://github.com/YOUR_GITHUB_USERNAME/playwright-e2e-demo/actions/workflows/playwright.yml/badge.svg)

End-to-end test suite for [SauceDemo](https://www.saucedemo.com) — a publicly available demo e-commerce application. Built with **Playwright** and **TypeScript** using the **Page Object Model** pattern.

## Tech Stack

- [Playwright](https://playwright.dev/) — cross-browser E2E testing
- TypeScript — type-safe test code
- Page Object Model — maintainable test architecture
- GitHub Actions — CI/CD pipeline with automated test runs

## Test Coverage

| Suite | Scenarios |
|-------|-----------|
| `auth.spec.ts` | Login (valid/invalid credentials, locked user), logout |
| `inventory.spec.ts` | Product listing, sorting (A-Z, Z-A, price), cart badge updates |
| `cart.spec.ts` | Add/remove items, cart state validation, navigation |
| `checkout.spec.ts` | Full checkout flow, form validation, order confirmation |

**26 tests** across 4 browsers: Chromium, Firefox, WebKit, Mobile Chrome.

## Project Structure

```
playwright-e2e-demo/
├── .github/workflows/playwright.yml   # CI pipeline
├── pages/                             # Page Object Model classes
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── tests/                             # Test specs
│   ├── auth.spec.ts
│   ├── inventory.spec.ts
│   ├── cart.spec.ts
│   └── checkout.spec.ts
├── playwright.config.ts               # Playwright configuration
└── package.json
```

## Getting Started

```bash
# Install dependencies
npm install

# Install browsers
npx playwright install

# Run all tests
npm test

# Run with headed browsers (visible)
npm run test:headed

# Run specific test file
npx playwright test tests/auth.spec.ts

# Open interactive UI mode
npm run test:ui
```

## Viewing Reports

After a test run, open the HTML report:

```bash
npm run test:report
```

## CI / GitHub Actions

Tests run automatically on every push and pull request to `main`. The workflow:
1. Installs Node.js 20 and project dependencies
2. Installs Playwright browsers
3. Runs all tests on Chromium
4. Uploads the HTML report as a build artifact (retained for 14 days)

## Key Patterns Demonstrated

- **Page Object Model** — UI interactions encapsulated in page classes, keeping tests clean and DRY
- **`data-test` selectors** — resilient locators that survive style/layout changes
- **`beforeEach` setup** — shared login state without repetition
- **Assertions with `expect`** — Playwright's auto-retrying assertions for stable async tests
- **Cross-browser config** — single config covers Chromium, Firefox, Safari, and mobile
- **Failure artifacts** — screenshots and videos captured automatically on test failure
