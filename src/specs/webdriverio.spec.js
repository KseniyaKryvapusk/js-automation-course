const { page } = require("../po");

describe("WebdriverIO cross-browser E2E suite", () => {
  it("should open home page and display primary CTA button", async () => {
    await page("home").open();

    await expect(browser).toHaveTitle(
      "Open source test automation for web, mobile and desktop apps | WebdriverIO"
    );
    await expect(page("home").primaryCtaButton).toBeClickable();
  });

  it("should open search modal and display search results", async () => {
    await page("home").open();
    await page("home").search.open();
    await page("home").search.search("assertions");

    await expect(page("home").search.modal).toBeDisplayed();
    await expect(page("home").search.hits).toBeDisplayed();
  });

  it("should open Getting Started documentation page", async () => {
    await page("home").open();
    await page("home").clickPrimaryCta();

    await expect(browser).toHaveUrl(/\/docs\/gettingstarted/i);
    await expect(page("docs").heading).toHaveText(/Getting Started/i);
  });

  it("should open API documentation page and display article", async () => {
    await page("home").open();
    await page("home").header.clickNavLink("API");

    await expect(browser).toHaveUrl(/\/docs\/api/i);
    await expect(page("docs").heading).toBeDisplayed();
    await expect(page("docs").article).toBeDisplayed();
  });

  it("should open Blog page and display post links", async () => {
    await page("blog").open();

    await expect(page("blog").firstPostLink).toBeDisplayed();
  });
});
