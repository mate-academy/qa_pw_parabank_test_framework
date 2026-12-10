# Task Description

To see the description of the task assignment [follow the link](https://github.com/mate-academy/qa_pw_parabank_test_framework/blob/main/TaskDescription.md). 

# Repository Overview

This repository contains a test automation framework for the [Parabank](https://parabank.parasoft.com/parabank/index.htm) bank application testing. 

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

Prerequisites (run once in the project root):

```
npm ci
npx playwright install
```

Run all the tests:

```
npx playwright test
```

or with the npm script:

```
npm test
```

Run the tests of one area or one file:

```
npx playwright test tests/notLoggedInUser
npx playwright test tests/loggedInUser/payments/billPay
npx playwright test tests/loggedInUser/loans/requestLoan/requestLoanApproved.spec.js
```

Run the tests with the browser window visible or in the UI mode:

```
npx playwright test --headed
npx playwright test --ui
```

Tests are organized in folders `tests/<parentSuite>/<suite>/<subSuite>`,
for example `tests/loggedInUser/payments/transferFunds`.
The Allure hierarchy is added automatically from the folder names.
Every test registers its own new user, so the tests do not depend on each other.

## How to generate report

Prerequisites: Java 8 or higher and the Allure commandline tool:

```
npm install -g allure-commandline
allure --version
```

The tests save results to the `allure-results` folder.

Generate the report and open it in the browser:

```
allure serve allure-results
```

or with the npm script:

```
npm run report
```

Generate a static report to the `allure-report` folder and open it later:

```
npm run report:generate
npm run report:open
```

To get a report of only the latest run, delete the `allure-results` folder before running the tests.
