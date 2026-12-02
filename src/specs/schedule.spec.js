const { schedulePage } = require("../po/pages");

describe('Schedule page', () => {
  beforeEach(async () => {
    await schedulePage.open();
  });

  it('should switch the calendar to Month view', async () => {
    await schedulePage.toolbar.switchView('Month');

    await expect(schedulePage.toolbar.viewItem('Month')).toHaveElementClass('e-active-view');
    await expect(schedulePage.toolbar.viewItem('Week')).not.toHaveElementClass('e-active-view');
    await expect(schedulePage.monthView).toExist();
  });
});