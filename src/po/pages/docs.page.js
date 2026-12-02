const BasePage = require("./base.page");

class DocsPage extends BasePage {
  constructor(path = "/docs/gettingstarted") {
    super(path);
  }

  get article() {
    return $("article");
  }
}

module.exports = DocsPage;
