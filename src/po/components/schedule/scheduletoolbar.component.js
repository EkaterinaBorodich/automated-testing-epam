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

  async switchView(name) {
    await this.viewButton(name).click();
  }
}

module.exports = ScheduleToolbarComponent;