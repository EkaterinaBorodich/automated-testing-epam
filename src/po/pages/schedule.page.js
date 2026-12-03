const { ScheduleToolbarComponent } = require('../components');
const BasePage = require('./base.page');


class SchedulePage extends BasePage {
  constructor() {
    super('calendar'); 
    this.toolbar = new ScheduleToolbarComponent(); 
  }

  get monthView() {
    return $('.e-month-view');
  }
}

module.exports = SchedulePage;