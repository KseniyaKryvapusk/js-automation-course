const BaseComponent = require("./base.component");

const NAV_LINKS = {
  docs: "/docs/gettingstarted",
  api: "/docs/api",
  blog: "/blog",
};

class HeaderComponent extends BaseComponent {
  constructor() {
    super("nav.navbar");
  }

  get searchButton() {
    return this.rootEl.$(".DocSearch-Button");
  }

  /**
   * @param {"Docs"|"API"|"Blog"} name visible navbar link name
   */
  getNavLink(name) {
    const href = NAV_LINKS[name.toLowerCase()];
    if (!href) {
      throw new Error(`Unknown navbar link "${name}"`);
    }
    return this.rootEl.$(`.navbar__link[href*="${href}"]`);
  }

  async clickNavLink(name) {
    const link = this.getNavLink(name);
    await link.waitForClickable();
    await link.click();
  }

  async clickSearchButton() {
    await this.searchButton.waitForClickable();
    await this.searchButton.click();
  }
}

module.exports = HeaderComponent;
