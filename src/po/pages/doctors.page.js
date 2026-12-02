const BasePage = require('./base.page');

class DoctorsPage extends BasePage {
  constructor() {
    super('doctors');
  }

  get moduleTitle() {
    return $('.module-title');
  }
}

module.exports = DoctorsPage;