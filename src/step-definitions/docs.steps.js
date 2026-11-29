const { Then } = require("@wdio/cucumber-framework");
const { page } = require("../po");

Then("the docs page heading should contain {string}", async (text) => {
  await expect(page("docs").heading).toHaveText(new RegExp(text, "i"));
});

Then("the docs page heading should be displayed", async () => {
  await expect(page("docs").heading).toBeDisplayed();
});

Then("the docs article should be displayed", async () => {
  await expect(page("docs").article).toBeDisplayed();
});
