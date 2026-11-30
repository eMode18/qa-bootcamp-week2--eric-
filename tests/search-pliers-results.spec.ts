import { test, expect } from "@playwright/test";
import { ProductsPage } from "./pages/ProductsPage";

test("searching for pliers returns only products with pliers in the name", async ({ page }) => {
  const productsPage = new ProductsPage(page);

  await productsPage.open();
  await productsPage.searchFor("pliers");

  await expect(productsPage.productNames).toHaveText([
    "Combination Pliers",
    "Pliers",
    "Long Nose Pliers",
    "Slip Joint Pliers",
  ]);
});
