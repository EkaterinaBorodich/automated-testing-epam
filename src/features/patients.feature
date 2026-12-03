Feature: Patients

Scenario: A name that does not exist finds no patients
    Given I am on the patient list
    When I search for a patient name that does not exist
    Then no patients are shown