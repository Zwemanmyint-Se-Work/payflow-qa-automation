# PayFlow QA Automation

A full-stack QA automation portfolio project demonstrating UI testing, REST API testing, database validation, and Behavior-Driven Development (BDD) using Playwright, TypeScript, Cucumber, and PostgreSQL.

## Project Overview

This project demonstrates practical QA engineering skills through automated testing of the ParaBank public demo application and a separate local PostgreSQL QA database.

### Key Features

- UI automation using Playwright and TypeScript.
- Page Object Model (POM) design pattern.
- REST API testing and response validation.
- API schema validation using Zod.
- PostgreSQL database testing.
- SQL constraints and transaction testing.
- BDD scenarios using Cucumber.
- HTML test reporting.
- CI/CD automation using GitHub Actions.

## Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Programming language |
| Playwright | UI and API automation |
| Cucumber | BDD testing |
| PostgreSQL | Database testing |
| SQL | Database queries and validation |
| Zod | API schema validation |
| Node.js | Runtime environment |
| GitHub Actions | CI/CD pipeline |

## Project Structure

```text
payflow-qa-automation/
|-- api/
|-- documentation/
|-- features/
|-- pages/
|-- step-definitions/
|-- test-data/
|-- tests/
|   |-- api/
|   |-- database/
|-- types/
|-- .github/
|   |-- workflows/
|-- cucumber.js
|-- playwright.config.ts
|-- package.json
|-- tsconfig.json
|-- README.md
```

## Test Coverage

| Test Area | Coverage |
|---|---:|
| UI Automation | 10 tests |
| REST API and API Validation | 10 tests |
| PostgreSQL Database | 10 tests |
| Cucumber BDD | 2 scenarios / 10 steps |

**Total: 30 Playwright tests passed, plus 2 Cucumber scenarios passed.**

## Application Under Test

ParaBank public demo:

https://parabank.parasoft.com/parabank/index.htm

The PostgreSQL database is a separate local QA test database and is not connected to the ParaBank application backend.

## Running the Tests

### 1. Install Dependencies

```bash
npm install
```

### 2. Install Playwright Browsers

```bash
npx playwright install
```

### 3. Run All Playwright Tests

```bash
npx playwright test
```

### 4. Run BDD Tests

```bash
npm run test:bdd
```

### 5. Run Specific Test Suites

```bash
npx playwright test tests/api/
```

```bash
npx playwright test tests/database/
```

### 6. View Playwright HTML Report

```bash
npx playwright show-report
```

Cucumber report:

```text
reports/cucumber-report.html
```

## CI/CD

GitHub Actions automatically executes the Playwright and Cucumber test suites on pushes and pull requests to the configured main branches.

Test reports are uploaded as workflow artifacts.

## Skills Demonstrated

- Test case design and test execution.
- UI automation and Page Object Model.
- API testing and response validation.
- Positive and negative testing.
- Database testing and SQL validation.
- Transaction and rollback testing.
- BDD with Gherkin.
- TypeScript automation development.
- CI/CD pipeline configuration.

## Project Purpose

This project was developed as a practical demonstration of QA Automation and Software Development Engineer in Test (SDET) skills.
