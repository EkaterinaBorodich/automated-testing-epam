const BaseComponent = require('../common/base.component');

class ScheduleToolbarComponent extends BaseComponent {
  constructor() {
    super('.e-schedule-toolbar');
  }

  viewButton(name) {
    return this.rootEl.$(`button=${name}`);
  }

  viewItem(name) {
    return this.rootEl.$(`.e-views.e-${name.toLowerCase()}`);
  }

  get dateRange() {
    return this.rootEl.$('.e-date-range');
  }

  get nextButton() {
    return this.rootEl.$('.e-next button');
  }

  get previousButton() {
    return this.rootEl.$('.e-prev button');
  }

  async switchView(name) {
    await this.viewButton(name).click();
  }
}

module.exports = ScheduleToolbarComponent;