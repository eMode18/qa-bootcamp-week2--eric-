import { test, expect } from "@playwright/test";

// baseURL in playwright.config.ts points at the UI site, so the API address comes from .env
const API = process.env.TOOLSHOP_API_URL ?? "https://api.practicesoftwaretesting.com";

test("GET /products returns the first page of products with their key fields", async ({ request }) => {
  const response = await request.get(`${API}/products`);

  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toContain("application/json");

  const body = await response.json();

  // Products live in "data"; check it is an array first so a wrong shape fails with a clear message
  expect(Array.isArray(body.data)).toBe(true);

  // The list is paginated: page 1, with no more items than the page size
  expect(body.current_page).toBe(1);
  expect(body.data.length).toBeGreaterThan(0);
  expect(body.data.length).toBeLessThanOrEqual(body.per_page);
  expect(body.total).toBeGreaterThanOrEqual(body.data.length);

  // Every product has the fields a shopper sees on a product card
  for (const product of body.data) {
    expect(product).toEqual(
      expect.objectContaining({
        id: expect.any(String),
        name: expect.any(String),
        price: expect.any(Number),
        in_stock: expect.any(Boolean),
      }),
    );
    expect(product.price).toBeGreaterThan(0);
  }
});
