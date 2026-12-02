const BasePage = require("./base.page");

class HomePage extends BasePage {
  constructor() {
    super("/");
  }

  get primaryCtaButton() {
    return $$("div a.button--primary")[0];
  }

  async clickPrimaryCta() {
    await this.primaryCtaButton.waitForClickable();
    await this.primaryCtaButton.click();
  }
}

module.exports = HomePage;
