# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_parabank_test_framework/blob/main/TaskDescription.md). 

# Repository Overview

This repository contains a test automation framework for the [Parabank](https://parabank.parasoft.com/parabank/index.htm) bank application testing. 

## Table of contents

- [What is covered](#what-is-covered)
- [Project structure](#project-structure)
- [Installation](#installation)
- [How to run the tests](#how-to-run-the-tests)
- [How to generate the report](#how-to-generate-the-report)
- [How the shared user works](#how-the-shared-user-works)
- [Known issues and limitations of the application](#known-issues-and-limitations-of-the-application)
- [Not covered](#not-covered)
- [Notes for contributors](#notes-for-contributors)

## What is covered

| Area | Positive | Negative |
|---|---|---|
| Register | valid data | empty fields, passwords do not match, username already exists |
| Login | valid data | wrong credentials, empty fields |
| Open Account | by account type, new account in Overview, initial deposit transfer | - |
| Transfer Funds | transfer between accounts, balance check, transaction history | invalid amount |
| Bill Pay | valid payment, balance check, transaction history | empty fields, accounts do not match, invalid numeric fields |
| Update Profile | valid data, data is actually saved | empty fields |
| Find Transactions | by ID, by date, by date range, by amount | invalid values |

Roughly 70 tests in total, including parametrized ones.

## Project structure

```
src/
  common/
    helpers/        # price and date formatters, Allure and Playwright helpers
    logger/         # Logger with log levels
    testData/       # random test data generators (faker)
  ui/
    actions/        # reusable flows (e.g. registerUser)
    constants/      # error messages, field names, amounts
    pages/          # Page Object classes
tests/
  _fixtures/        # Playwright fixtures
  <section>/<type>/<name>.spec.js
```

Tests must always be placed exactly three levels deep: `tests/<section>/<type>/<file>.spec.js`
(for example `tests/billPay/negativeBillPay/emptyField.spec.js`).
The Allure hierarchy (`parentSuite`, `suite`, `subSuite`) is generated automatically from this path by the
`addAllureTestHierarchy` fixture, so a new test is placed correctly in the report without any extra code.
A file placed on a different level will break the hierarchy fixture.

# How to use this project

## Installation steps

To install the project follow the next steps:

1. Install Node.js.
2. Run the installation command in the project root.:
```bash
npm ci
```
3. Run the browsers installation in the project root.
```bash
npx playwright install
```
4. Install Allure commandline tool (Allure requires Java 8 or higher).
```bash
npm install -g allure-commandline
```

## How to run the tests

The configuration contains three projects:

| Project | Purpose |
|---|---|
| `setup` | registers one shared user and saves the browser session |
| `chromium` | all tests that run with the shared user session |
| `chromium-no-auth` | register and login tests, which need a clean browser without a session |

Run all tests:

```
npx playwright test
```

Run a single file or a folder:

```
npx playwright test tests/billPay/negativeBillPay/emptyField.spec.js
npx playwright test tests/billPay
```

Run in UI mode or in a visible browser:

```
npx playwright test --ui
npx playwright test --headed
```

Run only the setup project (creates the shared user session):

```
npx playwright test --project=setup
```

Log level is controlled in the `logger` fixture (`tests/_fixtures/fixturesGeneric.ts`).
Available levels: `debug`, `info`, `warn`, `error`. The default is `error`.

> **Important:** because Parabank is a public service protected by Cloudflare, running the whole suite many times in a row
> can get your IP temporarily limited. See [Known issues](#known-issues-and-limitations-of-the-application).
> While working on a feature, run a single file or a folder instead of the whole suite.


## How to generate report

Tests write raw results to the `allure-results` folder. The report is built from it.

Delete the old results before a new run, otherwise results of previous runs end up in the new report.
In PowerShell:

```
Remove-Item -Recurse -Force allure-results
```

On macOS or Linux:

```
rm -rf allure-results
```

Then run the tests and open the report in the browser:

```
npx playwright test
allure serve allure-results
```

`allure serve` generates the report in a temporary folder, starts a local web server, and opens the report
in your default browser automatically. If the browser does not open, copy the address printed in the terminal
(it looks like `http://127.0.0.1:<port>`) and paste it into the address bar.
Stop the server with `Ctrl+C`.

To build a permanent report instead:

```
allure generate allure-results -o allure-report --clean
allure open allure-report
```

Both `allure-results` and `allure-report` are listed in `.gitignore`.

What to look at in the report:

- **Suites**: tests grouped by folder structure (`parentSuite` / `suite` / `subSuite`).
- **Behaviors**: tests grouped by `epic` / `feature` / `story`.
- **Graphs**: statuses, severities, durations.
- **Timeline**: how tests were distributed in time.

## How the shared user works

Registering a new user in every test is slow, and it triggers Cloudflare rate limiting on the public site.
To reduce the number of requests, the framework registers one user per run:

1. The `setup` project registers a user once and saves the authenticated browser state to
   `playwright/.auth/user.json` (this folder is git-ignored).
2. Tests of the `chromium` project start with this state, so they are already logged in.

Consequences:

- Tests that use the shared user accumulate state (extra accounts, spent money). Such tests must compare values
  **before and after** an action and must not rely on absolute values.
- Tests that need a fresh user with a known state (for example, the Open Account tests, which expect exactly one initial
  account) still register their own user with the `registerUser` helper.
- Register and login tests run in `chromium-no-auth`, because they need a browser without a session.
- The setup assumes `workers: 1` and `fullyParallel: false`. With parallel execution tests would affect each other
  through the shared user.

The `registerUser` helper retries the registration with newly generated data if the site reports that the username
already exists, and logs every retry.

## Known issues and limitations of the application

These are properties of the public demo environment, not of the test code. Tests are written to describe the current behaviour
and are marked accordingly. Verified manually; re-check them, because the environment can change.

### Environment

1. **Cloudflare rate limiting.**
   Running many tests in a row (every registration is a request) leads to `Error 1015 - You are being rate limited`
   or to a `Verify you are human` page. Tests then fail in the registration step with a timeout while waiting for the result.
   - Every test passes when it is run on its own.
   - Do not try to bypass the check. Reduce the number of requests: run files or folders separately, do not enable
     `retries`, keep one worker, wait a few minutes after a ban.
2. **Shared public database.**
   Other people use the same service. Usernames must be unique, and test data must be unique too. The database is also reset
   periodically, so never hardcode existing users or account numbers.
3. **Slow and unstable responses.**
   Some pages respond with a delay. New data may appear in lists and history with a delay,
   so assertions use auto-retrying `expect` instead of fixed pauses.
4. **Instability during long runs.**
   When the whole suite is executed in one go (about 6 minutes), some of the last tests (for example, Update Profile)
   can fail with a timeout while waiting for the form, while the same tests pass when they are run on their own or in UI mode.
   Re-run the failed files separately before treating a failure as a defect.
5. **Date and time zone.**
   Transaction dates come from the server clock. Search-by-date tests read the date from the created transaction,
   they do not use the local date.

### Application behaviour

1. **Request Loan always fails.**
   Any request, with valid or invalid values and with different accounts, returns
   `An internal error has occurred and has been logged.`
   Steps: register a user, open `Request Loan`, enter a loan amount and a down payment, click `Apply Now`.
   There is no deterministic result to verify, and a negative test could not tell validation from a server failure,
   so this page is **not covered by automated tests**.
2. **Transfer Funds returns an internal error for an invalid amount.**
   An empty or non-numeric amount produces `An internal error has occurred and has been logged.` instead of a user-friendly
   validation message. The negative tests describe this current behaviour. If the site is fixed, they will need to be updated.
3. **Transfer Funds accepts transfers that a real bank would reject.**
   A transfer to the same account and a transfer of an amount larger than the balance both complete with `Transfer Complete!`.
   Negative tests for these cases are not written, because the application does not reject them.
4. **Update Profile does not validate field contents.**
   Besides the required fields, the form accepts any value. For example, letters in the `Phone #` field are saved
   without any error, and the same applies to zip code, state and the other fields. Only empty required fields
   (first name, last name, address, city, state, zip code) produce an error, so the negative tests cover empty fields only.
   The phone number is not required at all.
5. **Update Profile is unstable.**
   The form loads the current user data in a separate request after the page is opened. Typing before the data has loaded
   can be overwritten by the old values, and the save sometimes ends with
   `An internal error has occurred and has been logged.` Tests wait until the form is filled with the loaded data before typing,
   but occasional failures on the server side are still possible.
6. **Bill Pay validates only some fields.**
   Only `Account #`, `Verify Account #` and `Amount` reject non-numeric values
   (`Please enter a valid number.` / `Please enter a valid amount.`). All other fields accept any text.
   Every field has several hidden error elements (for example `-empty`, `-mismatch`, `-invalid`), so the tests locate the error
   by its specific id and the visible text.
7. **Select elements have no `name` attribute.**
   Dropdowns must be located by `id` or by role, not by `name`. Bill Pay form inputs, on the other hand,
   have a `name` but no `id`.
8. **A new user starts with a single account.**
   Tests that transfer money between accounts first open an additional account. Opening an account requires
   a minimum deposit of $100 from an existing account.

## Not covered

- Request Loan (see above).
- Transfer to the same account and transfer above the balance (the application allows them).
- Format validation of Update Profile fields other than "required" (the application does not validate them).
- Cross-browser runs: only Chromium is configured.
- API-level tests of the Parabank REST services.

## Notes for contributors

- Add a page class to `src/ui/pages/` and a fixture for it in `tests/_fixtures/`.
- Locate elements by `id` or role. Never use a text locator that matches only a part of a longer text if the text can change.
- Keep error messages, field names, amounts and account types in `src/ui/constants/`, not inside tests.
- Generate test data with the generators in `src/common/testData/`. Do not hardcode usernames, e-mails or amounts.
- Keep amounts as numbers and format them with the helpers in `src/common/helpers/`.
- Do not log passwords or other sensitive data in step descriptions.
- Run `npx prettier --write .` and check the lint output before committing.