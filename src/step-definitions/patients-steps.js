const { Given, When, Then } = require("@wdio/cucumber-framework");
const { patientsPage } = require("../po/pages");

Given('I am on the patient list', async()=>{
    await patientsPage.open();
})

When('I search for a patient name that does not exist', async() =>{
    await patientsPage.searchFor(`NoSuchPatient${Date.now()}`);
})

Then('no patients are shown',async()=>{
    await expect(patientsPage.noRecordsMessage).toExist();
    await expect(patientsPage.rows).toBeElementsArrayOfSize(0);
})