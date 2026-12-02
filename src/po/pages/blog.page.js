const BasePage = require("./base.page");

class BlogPage extends BasePage {
  constructor() {
    super("/blog");
  }

  get firstPostLink() {
    return $("(//article//h2/a)[1]");
  }
}

module.exports = BlogPage;
