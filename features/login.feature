Feature: Customer Login

  Scenario: Successful login with valid credentials
    Given the customer is on the ParaBank login page
    When the customer enters valid credentials
    And clicks the login button
    Then the customer should see the account overview page

  Scenario: Login fails with invalid credentials
    Given the customer is on the ParaBank login page
    When the customer enters invalid credentials
    And clicks the login button
    Then the customer should see an invalid login message