const { Given, When, Then } = require("@wdio/cucumber-framework");
const { dashboardPage } = require("../po/pages");

Given('I am on the dashboard page', async () => {
  await dashboardPage.open();
});

When('I navigate to {string} using the side menu', async (route) => {
  await dashboardPage.sideMenu.navigateTo(route);
});

Then('the address bar shows {string}', async (address) => {
  await expect(browser).toHaveUrl(expect.stringContaining(address));
});

Then('{string} is the only highlighted menu entry', async (route) => {
  await expect(dashboardPage.sideMenu.item(route)).toHaveElementClass('active-item');
  await expect(dashboardPage.sideMenu.activeItems).toBeElementsArrayOfSize(1);
});