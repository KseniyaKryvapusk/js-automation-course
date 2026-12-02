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

  get hitItems() {
    return this.rootEl.$$(".DocSearch-Hit");
  }

  /**
   * @returns {Promise<string[]>} visible text of every search result
   */
  async getHitTexts() {
    return this.hitItems.map((hit) => hit.getText());
  }

  /**
   * Waits until at least one search result contains the text (case-insensitive).
   * Results are re-rendered while the search is debounced, so they are polled.
   * Does not throw on timeout: the caller's assertion reports the actual results.
   */
  async waitForHitContaining(text) {
    const expected = text.toLowerCase();
    await browser
      .waitUntil(async () => {
        const texts = await this.getHitTexts();
        return texts.some((hitText) => hitText.toLowerCase().includes(expected));
      })
      .catch(() => {});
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
