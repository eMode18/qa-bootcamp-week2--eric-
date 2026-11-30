import { test, expect } from "@playwright/test";

// The site uses `data-test` rather than the default `data-testid`
test.use({ testIdAttribute: "data-test" });

const searchTerms = ["Pliers", "Hammer", "Saw"];

// Each term generates its own independent test (own page, own navigation, no shared state)
for (const term of searchTerms) {
  test(`searching for "${term}" shows only ${term} products`, async ({ page }) => {
    const termRegex = new RegExp(term, "i");

    // Arrange: shopper is on the home page
    await page.goto("https://practicesoftwaretesting.com/");

    // Act: search for the term
    await page.getByTestId("search-query").fill(term);
    await page.getByTestId("search-submit").click();

    // Locators
    const searchCaption = page.getByTestId("search-caption");
    const productCards = page.locator("a.card");
    const productNames = page.getByTestId("product-name");

    // Assert 1: the page is showing results for THIS search (not the initial list)
    await expect(searchCaption).toContainText(term);

    // Assert 2: at least one product is returned, and the first one matches
    await expect(productNames.first()).toContainText(termRegex);
    await expect(productCards).not.toHaveCount(0);

    // Assert 3: no product in the results lacks the term (actual non-matches == expected 0)
    await expect(productCards.filter({ hasNotText: termRegex })).toHaveCount(0);
  });
}