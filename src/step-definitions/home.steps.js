const { When, Then } = require("@wdio/cucumber-framework");
const { page } = require("../po");

Then("the primary call-to-action button should be clickable", async () => {
  await expect(page("home").primaryCtaButton).toBeClickable();
});

When("I click the primary call-to-action button", async () => {
  await page("home").clickPrimaryCta();
});

When("I click the {string} link in the navigation bar", async (linkName) => {
  await page("home").header.clickNavLink(linkName);
});
