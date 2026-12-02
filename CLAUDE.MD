# Project rules for AI assistants

## Stack
Playwright Test (JavaScript, CommonJS), Cucumber, Page Object Model. Tests run against external demo sites.

## Test standards
- Use the page objects in `pageObjects/` (through `poManager.js`). No raw selectors inside spec files.
- Locator order: getByRole, getByLabel, getByTestId, getByText. Use CSS only when none of those work, and add a comment saying why. No XPath.
- No `waitForTimeout` or hard sleeps. Use web-first assertions (`await expect(locator).toBeVisible()`).
- No `test.only`, `test.skip`, or `page.pause()` in committed code.
- Every test must run on its own and must not depend on another test's data or order.
- Use `test.step()` for long flows so reports are readable.

## Security and privacy
- Never read, print, or edit `.env`, `state.json`, or anything in `playwright/.auth/`.
- Use only variables from `utils/env.js`. Never hard-code credentials, tokens, or emails.
- Use synthetic test data only. Never put real customer data in code, prompts, or test data files.
- Do not run tests against production sites.

## When fixing a failing test
1. Find the root cause first: locator change, timing, test data, environment, or a real product bug.
2. You may fix locators and waits.
3. Do NOT change an expected value or weaken an assertion to make a test pass. If the product behavior may have changed, stop and ask the human.
4. If it looks like a real product bug, say so and recommend a defect ticket. Do not patch the test.
5. State the root cause in the commit message.

## Done means
- `npm run lint` passes.
- The changed test passes 5 times in a row: `npx playwright test <file> --repeat-each=5`.

## Commits and attribution
- Any commit where AI wrote or changed code ends with a trailer line:
  `Co-Authored-By: <tool name> <noreply@...>` (for example `Co-Authored-By: Claude <noreply@anthropic.com>`).
- Claude Code adds this line automatically. For Copilot, Gemini, or chat-based help, add it by hand.
- The commit message states the root cause for any test repair.
- Tick the "AI-assisted" box in the PR template.
- Find AI-assisted commits later with: `git log --grep="Co-Authored-By"`