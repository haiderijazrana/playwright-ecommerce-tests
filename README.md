# Playwright e-commerce tests

[![tests](https://github.com/haiderijazrana/playwright-ecommerce-tests/actions/workflows/tests.yml/badge.svg)](https://github.com/haiderijazrana/playwright-ecommerce-tests/actions/workflows/tests.yml)

UI tests for [saucedemo.com](https://www.saucedemo.com), a public practice shop, written with Playwright and TypeScript.

## What is tested

| File | Covers |
|---|---|
| `login.spec.ts` | Login, rejected logins, protected pages, logout |
| `products.spec.ts` | Product list, sorting, cart badge |
| `checkout.spec.ts` | Full purchase with price and tax checks, required fields |
| `accessibility.spec.ts` | Serious WCAG A/AA issues, using axe-core |
| `known-defects.spec.ts` | Bugs in the site's deliberately broken account |

Every test runs in Chromium, Firefox, WebKit and a mobile screen size.

## Run it

```bash
npm ci
npx playwright install
npm test              # everything
npm run test:smoke    # main paths only, Chromium
npm run report        # open the last HTML report
```

## How it is built

- **Page objects** in `pages/` hold the locators and actions. Tests hold the assertions.
- **Fixtures** in `fixtures/test.ts` give each test a fresh, logged-in page, so tests can run in any order.
- **Known defects** use `test.fail()`. They describe the correct behaviour, and the run goes red once the bug is fixed.
- **Early clicks:** the site can ignore a click made right after the page appears. I found this in WebKit, so the menu and cart steps confirm the click worked and try again if not.
- **On failure** the HTML report includes a screenshot and a trace.
- **GitHub Actions** type-checks first, then runs the four browser setups in parallel.

The login details in `data/users.ts` are public and shown on the site's own login page.
