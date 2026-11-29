const { Then } = require("@wdio/cucumber-framework");
const { page } = require("../po");

Then("the first blog post link should be displayed", async () => {
  await expect(page("blog").firstPostLink).toBeDisplayed();
});
