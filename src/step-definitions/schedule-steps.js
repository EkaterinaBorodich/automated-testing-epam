const { Given, When, Then } = require("@wdio/cucumber-framework");
const { schedulePage } = require("../po/pages");

Given('I am on the calendar', async() => {
    await schedulePage.open();
});

When('I switch the calendar to {string} view', async(view)=>{
    await schedulePage.toolbar.switchView(view);
});

Then('the {string} view is selected', async(view)=>{
    await expect(schedulePage.toolbar.viewItem(view)).toHaveElementClass('e-active-view');
});

When('I remember the shown date range', async()=>{
    this.rememberDateRange = await schedulePage.toolbar.dateRange.getText();
});

When('I go to the next period', async() => {
    await schedulePage.toolbar.nextButton.click();
});

Then('the shown date range is different', async() => {
    await expect(schedulePage.toolbar.dateRange).not.toHaveText(this.rememberDateRange);
});

When('I go to the previous period', async() => {
    await schedulePage.toolbar.previousButton.click();
})

Then('the shown date range is the remembered one', async() => {
    await expect(schedulePage.toolbar.dateRange).toHaveText(this.rememberDateRange);
})