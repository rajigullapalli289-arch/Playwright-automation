# Playwright Automation

JavaScript UI and API automation examples using [Playwright Test](https://playwright.dev/docs/intro). Tests run against external training/demo sites; there is no local application server to start.

## Setup

Requirements: Node.js 18+ and npm.

```bash
npm ci
npx playwright install chromium webkit
cp .env.example .env
```

Fill in `.env` with demo account credentials you are authorized to use:

```dotenv
APP_EMAIL=your-demo-account-email
CLIENT_PASSWORD=your-client-site-password
EVENTHUB_PASSWORD=your-eventhub-password
```

Do not commit `.env` or credentials. Some tests create orders or events on the demo sites.

## Run tests

```bash
npm test                                      # Run all tests in Chromium and WebKit
npx playwright test --project=chromium        # Run Chromium only
npx playwright test --project=webkit          # Run WebKit only
npx playwright test tests/uploadDownload.spec.js  # Run one spec
npx playwright test --debug                   # Debug with Playwright Inspector
npm run cucumber                              # Run Cucumber feature scenarios
```

Local Chromium runs with a visible browser; WebKit runs headlessly. GitHub Actions runs Playwright on Chromium and runs Cucumber scenarios in a separate Chromium job. Configure the `APP_EMAIL`, `CLIENT_PASSWORD`, and `EVENTHUB_PASSWORD` GitHub secrets for scenarios that log in.

## Review results

Playwright saves the HTML report to `playwright-report/` and test artifacts to `test-results/`.

```bash
npx playwright show-report
npx playwright show-trace path/to/trace.zip
```

The tests cover UI forms and interactions, checkout, event booking/refunds, API calls, network routing, browser storage, fixtures, and Excel download/upload.

## AI usage policy

This repo uses AI coding assistants (Claude Code, Copilot, Gemini) to help write and maintain tests. Rules:

- **Approved tools:** Claude Code, GitHub Copilot, Gemini. Use your own accounts, no shared credentials.
- **No real data in prompts:** only synthetic test data. Never paste secrets, tokens, passwords, or real customer data into an AI tool.
- **Human review is required:** every AI-assisted change goes through a pull request and is read and understood by the author. The PR template has an "AI-assisted" checkbox.
- **Standards:** AI tools follow `CLAUDE.md` (locator order, no hard waits, no weakened assertions, repair rules).
- **Permissions:** `.claude/settings.json` blocks Claude Code from reading `.env`, `state.json`, and auth state files.

### Automated checks
- `npm run lint` runs ESLint with `eslint-plugin-playwright` (missing awaits, hard waits, skipped or focused tests, bare `isVisible()` calls).
- CI runs lint, a secret scan (gitleaks), and a dependency audit on every pull request.
- Changed tests are repeated 5 times in CI to catch flaky tests before merge.
