const { dashboardPage, doctorsPage} = require('../po/pages');

describe('Dashboard page', () => {
  beforeEach(async () => {
    await dashboardPage.open();
  });

  it('should have the correct page title', async () => {
    await expect(browser).toHaveTitle('Appointment Planner - Syncfusion Angular Components Showcase App');
    await expect(dashboardPage.header.appName).toHaveText('APPOINTMENT PLANNER');
  });

  it('should open the Doctors page from the side menu', async () => {
    await dashboardPage.sideMenu.item('doctors').click();

    await expect(browser).toHaveUrl(expect.stringContaining('#/doctors'));
     await expect(doctorsPage.moduleTitle).toHaveText('DOCTORS LIST');
  });

  it('should highlight only the menu item of the opened page', async () => {
    await dashboardPage.sideMenu.item('patients').click();

    await expect(browser).toHaveUrl(expect.stringContaining('#/patients'));
    await expect(dashboardPage.sideMenu.item('patients')).toHaveElementClass('active-item');
    await expect(dashboardPage.sideMenu.activeItems).toBeElementsArrayOfSize(1);
  });
});