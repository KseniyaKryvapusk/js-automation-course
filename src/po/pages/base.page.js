const HeaderComponent = require("../components/header.component");
const SearchComponent = require("../components/search.component");

class BasePage {
  constructor(path = "/") {
    this.path = path;
    this.header = new HeaderComponent();
    this.search = new SearchComponent();
  }

  get heading() {
    return $("h1");
  }

  async open() {
    await browser.url(this.path);
  }
}

module.exports = BasePage;
