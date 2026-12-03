Feature: Side menu navigation

Scenario Outline: The side menu takes me to <section>
    Given I am on the dashboard page
    When I navigate to "<route>" using the side menu
    Then the address bar shows "#/<route>"
    And "<route>" is the only highlighted menu entry

Examples:
    | section  | route    |
    | Doctors  | doctors  |
    | Patients | patients |
    | Schedule | calendar |
