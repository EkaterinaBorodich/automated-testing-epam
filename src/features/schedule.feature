Feature: Schedule

Scenario Outline: The calendar can be shown in <section> view
    Given I am on the calendar
    When I switch the calendar to "<view>" view
    Then the "<view>" view is selected

Examples:
    | view    |
    | Day     |
    | Week    |
    | Month   |

Scenario: Moving to the next period and back returns to the same dates
    When I remember the shown date range
    And I go to the next period
    Then the shown date range is different
    When I go to the previous period
    Then the shown date range is the remembered one