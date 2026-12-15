import { expect, test } from "@playwright/test";

test("the workshop shell uses the real backend", async ({ page, request }, info) => {
  const health = await request.get("/api/health");
  expect(await health.json()).toEqual({status: "ok", application: "Penguin Calculator"});
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Penguin Calculator" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Backend ready");
  await page.screenshot({path: info.outputPath("calculator-starter.png")});
});

test("the decimal form preserves trailing zeros and displays server responses", async ({page}) => {
  await page.route("**/api/calculate", route => {
    expect(route.request().postDataJSON()).toEqual({operation: "add", left: "1.20", right: "2.3"});
    return route.fulfill({json: {result: "3.50"}});
  });
  await page.goto("/");
  await page.getByRole("button", {name: "Calculate"}).click();
  await expect(page.getByText("3.50", {exact: true})).toBeVisible();
  await page.route("**/api/calculate", route => route.fulfill({status: 422, json: {detail: {code: "invalid_decimal"}}}));
  await page.getByLabel("First number").fill("abc");
  await page.getByLabel("First number").press("Enter");
  await expect(page.getByRole("alert")).toContainText("decimal numbers");
});
