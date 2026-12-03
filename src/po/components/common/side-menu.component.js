const BaseComponent = require('./base.component');

class SideMenuComponent extends BaseComponent {
  constructor() {
    super('#plannerSiderBar');
  }

  item(name) {
    return this.rootEl.$(`[routerlink="/${name.toLowerCase()}"]`);
  }

  async navigateTo(name) {
    await this.item(name).click();
  }

  get activeItems() {
    return this.rootEl.$$('.active-item');
  }
}

module.exports = SideMenuComponent;