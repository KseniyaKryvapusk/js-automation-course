const { Given, Then } = require("@wdio/cucumber-framework");
const { page } = require("../po");

Given("I open the {string} page", async (pageName) => {
  await page(pageName).open();
});

Then("the page title should be {string}", async (title) => {
  await expect(browser).toHaveTitle(title);
});

Then("the URL should contain {string}", async (path) => {
  await expect(browser).toHaveUrl(expect.stringContaining(path));
});
