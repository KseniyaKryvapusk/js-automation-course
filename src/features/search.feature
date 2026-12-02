Feature: Documentation search

  Scenario Outline: Search modal shows results for "<term>"
    Given I open the "home" page
    When I open the search modal
    And I search for "<term>"
    Then the search modal should be displayed
    And the search results should be displayed
    And the search results should contain "<term>"

    Examples:
      | term       |
      | assertions |
      | selectors  |
      | click      |
