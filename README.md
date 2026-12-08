# Playwright Portfolio

UI tests and network mocking with **Playwright** and **TypeScript** on two public practice websites:

- [Swag Labs (saucedemo.com)](https://www.saucedemo.com): login, inventory, sorting, cart and checkout
- [Practice Software Testing](https://practicesoftwaretesting.com): cart flows with the Page Object Model and a mocked products API

## What this project shows

| Area | Where | Techniques |
| --- | --- | --- |
| Locator strategies | `tests/saucedemo/locators.spec.ts` | `getByRole`, `getByPlaceholder`, `getByText`, `filter({ hasText })`, `filter({ has })`, scoped locators, `selectOption` |
| Waits and assertions | `tests/saucedemo/waits-and-assertions.spec.ts` | auto-waiting, `waitForURL`, `waitForSelector`, per-action, per-assertion and per-test timeouts, soft assertions, `expect.poll`, reading text and attributes |
| Page Object Model | `pages/practice-software-testing/`, `tests/practice-software-testing/cart.spec.ts` | page classes with private locators and public actions, readable test steps |
| Network mocking | `tests/practice-software-testing/products-api-mock.spec.ts` | `page.route` + `route.fulfill` with typed test data, UI checked against a controlled API response |
| CI | `.github/workflows/playwright.yml` | type check and test run on every push and pull request, HTML report as an artifact |

## Project structure

```
pages/
  practice-software-testing/   Page Objects: HomePage, ProductPage, CartPage
tests/
  practice-software-testing/   cart tests (POM) and mocked API test
    test-data/                 mocked /products response
  saucedemo/                   locator, wait and assertion tests
playwright.config.ts
```

## How to run

Requirements: Node.js 20 or newer.

```bash
npm install
npx playwright install chromium

npm test                 # all tests
npm run test:saucedemo   # Swag Labs only
npm run test:pst         # Practice Software Testing only
npm run test:headed      # watch the browser
npm run report           # open the HTML report
```

## About

Written by **Olha Suprun**, QA Engineer (manual + automation), while building my test automation skills with Playwright.
The demo credentials for Swag Labs are public and shown on the site's login page.

[LinkedIn](https://www.linkedin.com/in/OlhaSuprun)
