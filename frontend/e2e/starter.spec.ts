import { expect, test } from "@playwright/test";

test("the workshop shell uses the real backend", async ({ page, request }, info) => {
  const health = await request.get("/api/health");
  expect(await health.json()).toEqual({status: "ok", application: "Penguin Calculator"});
  await page.goto("/");
  await expect(page.getByRole("heading", { name: "Penguin Calculator" })).toBeVisible();
  await expect(page.getByRole("status")).toHaveText("Backend ready");
  await page.screenshot({path: info.outputPath("calculator-starter.png")});
});
