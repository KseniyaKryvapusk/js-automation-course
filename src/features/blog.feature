Feature: WebdriverIO blog

  Scenario: Blog page shows post links
    Given I open the "blog" page
    Then the first blog post link should be displayed
