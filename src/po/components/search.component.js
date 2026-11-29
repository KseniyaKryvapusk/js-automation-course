const BaseComponent = require("./base.component");
const HeaderComponent = require("./header.component");

class SearchComponent extends BaseComponent {
  constructor() {
    super("div.DocSearch-Modal");
    this.header = new HeaderComponent();
  }

  get modal() {
    return this.rootEl;
  }

  get input() {
    return this.rootEl.$("input#docsearch-input");
  }

  get hits() {
    return this.rootEl.$$(".DocSearch-Hits")[0];
  }

  async open() {
    await this.header.clickSearchButton();
    await this.modal.waitForDisplayed();
  }

  async search(term) {
    await this.input.waitForDisplayed();
    await this.input.setValue(term);
    await this.hits.waitForDisplayed();
  }
}

module.exports = SearchComponent;
