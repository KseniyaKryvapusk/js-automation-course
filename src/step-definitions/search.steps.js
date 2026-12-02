const { When, Then } = require("@wdio/cucumber-framework");
const { page } = require("../po");

When("I open the search modal", async () => {
  await page("home").search.open();
});

When("I search for {string}", async (term) => {
  await page("home").search.search(term);
});

Then("the search modal should be displayed", async () => {
  await expect(page("home").search.modal).toBeDisplayed();
});

Then("the search results should be displayed", async () => {
  await expect(page("home").search.hits).toBeDisplayed();
});

Then("the search results should contain {string}", async (term) => {
  await page("home").search.waitForHitContaining(term);
  const hitTexts = await page("home").search.getHitTexts();

  // On failure the diff shows every result text
  expect(hitTexts).toEqual(
    expect.arrayContaining([expect.stringMatching(new RegExp(term, "i"))])
  );
});
