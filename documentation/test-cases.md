# PayFlow / ParaBank Test Cases

| ID | Test scenario | Expected result | Status |
| :--- | :--- | :--- | :--- |
| TC001 | Open login page | Login form is visible | Pending |
| TC002 | Check username field | Username input is visible | Pending |
| TC003 | Check password field | Password input is visible | Pending |
| TC004 | Check login button | Login button is visible | Pending |
| TC005 | Open registration page | Registration form is visible | Pending |
| TC006 | Submit empty login form | Appropriate validation or error appears | Pending |
| TC007 | Login with invalid credentials | Login is rejected | Pending |

## API Test Cases

### Login and Customer API

| Test ID | Scenario | Expected Result |
|---|---|---|
| API001 | Valid customer login | HTTP 200 and valid customer data |
| API002 | Retrieve customer information | Customer details returned correctly |
| API003 | Invalid login credentials | HTTP 400 and error message |

### Account API

| Test ID | Scenario | Expected Result |
|---|---|---|
| API004 | Retrieve valid customer accounts | HTTP 200 and valid account list |
| API005 | Retrieve accounts for invalid customer | HTTP 400 and error message |

### Account Validator Unit Tests

| Test ID | Scenario | Expected Result |
|---|---|---|
| TC001 | Valid accounts | Validation succeeds |
| TC002 | Duplicate account IDs | Validation fails |
| TC003 | Unexpected customer ID | Validation fails |
| TC004 | Invalid account balance | Validation fails |
| TC005 | Invalid account type | Validation fails |