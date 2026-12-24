# PayFlow QA Automation — Test Coverage

## Project Overview

Automated testing project using Playwright, TypeScript, Cucumber BDD, REST API testing, and PostgreSQL.

**Application under test:** ParaBank Demo  
**Database:** Local PostgreSQL QA test database  
**Automation framework:** Playwright  
**BDD framework:** Cucumber  
**Language:** TypeScript

## 1. UI Test Cases

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| UI001 | Open login page | Login form is visible | Passed |
| UI002 | Check username field | Username input is visible | Passed |
| UI003 | Check password field | Password input is visible | Passed |
| UI004 | Check login button | Login button is visible | Passed |
| UI005 | Open registration page | Registration form is visible | Passed |
| UI006 | Submit empty login form | Appropriate validation or error appears | Passed |
| UI007 | Login with invalid credentials | Login is rejected or error is displayed | Passed |

**Execution:** Full Playwright suite — 10 tests passed.

*Note: Three additional UI test cases are not individually documented here yet.*

## 2. REST API Test Cases

### Login and Customer API

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| API001 | Valid customer login | HTTP 200 and valid customer data | Passed |
| API002 | Retrieve customer information | Customer details returned correctly | Passed |
| API003 | Invalid login credentials | HTTP 400 and error response | Passed |

### Account API

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| API004 | Retrieve valid customer accounts | HTTP 200 and valid account list | Passed |
| API005 | Retrieve accounts for invalid customer | HTTP 400 and error response | Passed |

### Account Validator Unit Tests

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| VAL001 | Validate valid accounts | Validation succeeds | Passed |
| VAL002 | Detect duplicate account IDs | Validation fails | Passed |
| VAL003 | Detect unexpected customer ID | Validation fails | Passed |
| VAL004 | Validate account balance | Invalid balance is rejected | Passed |
| VAL005 | Validate account type | Invalid account type is rejected | Passed |

## 3. PostgreSQL Database Test Cases

| Test ID | Test Scenario | Expected Result | Status |
|---|---|---|---|
| DB001 | Verify database connection | Database connection succeeds | Passed |
| DB002 | Retrieve customer by email | Correct customer information is returned | Passed |
| DB003 | Verify default customer balance | Default balance is 0.00 | Passed |
| DB004 | Verify customer record count | Expected baseline records are returned | Passed |
| DB005 | Insert duplicate customer email | Unique constraint violation is returned | Passed |
| DB006 | Insert NULL first name | NOT NULL constraint violation is returned | Passed |
| DB007 | Update customer balance in transaction | Update succeeds and transaction rolls back | Passed |
| DB008 | Verify customer balances | Stored balances match expected values | Passed |
| DB009 | Delete customer in transaction | Record is deleted within transaction and rollback restores state | Passed |
| DB010 | Verify email uniqueness | Duplicate email is rejected and original record remains | Passed |

## 4. Cucumber BDD Scenarios

### Feature: Customer Login

| Scenario ID | Scenario | Expected Result | Status |
|---|---|---|---|
| BDD001 | Successful login with valid credentials | Customer reaches account overview | Passed |
| BDD002 | Login with invalid credentials | Application error message is displayed | Passed |

**Execution results:**
- 2 scenarios passed
- 10 steps passed

**Important observation:** The ParaBank demo currently displays an internal server error for invalid login credentials. This is documented as observed demo application behavior, not as the ideal authentication response.

## 5. Test Execution Summary

| Test Suite | Passed |
|---|---:|
| UI Automation | 10 |
| REST API and API Validator | 10 |
| PostgreSQL Database | 10 |
| Cucumber BDD | 2 scenarios |
| Cucumber Steps | 10 |
| **Total Playwright Tests** | **30** |

**Additional BDD execution:** 2 scenarios and 10 steps passed.

## 6. Technologies and Tools

- Playwright
- TypeScript
- Node.js
- Cucumber BDD
- PostgreSQL
- SQL
- Zod schema validation
- Git and GitHub
- GitHub Actions CI/CD

## 7. Reporting

- Playwright HTML Report
- Cucumber HTML Report
- GitHub Actions test execution and artifact reporting

## 8. Project Structure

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
