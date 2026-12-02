Feature: Navigation to documentation pages

  Scenario: Primary call-to-action button opens the Getting Started page
    Given I open the "home" page
    When I click the primary call-to-action button
    Then the URL should contain "/docs/gettingstarted"
    And the docs page heading should contain "Getting Started"

  Scenario: API navbar link opens the API documentation page
    Given I open the "home" page
    When I click the "API" link in the navigation bar
    Then the URL should contain "/docs/api"
    And the docs page heading should be displayed
    And the docs article should be displayed
