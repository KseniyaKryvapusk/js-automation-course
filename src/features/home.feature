Feature: WebdriverIO home page

  Scenario: Home page shows the title and the primary call-to-action button
    Given I open the "home" page
    Then the page title should be "Open source test automation for web, mobile and desktop apps | WebdriverIO"
    And the primary call-to-action button should be clickable
