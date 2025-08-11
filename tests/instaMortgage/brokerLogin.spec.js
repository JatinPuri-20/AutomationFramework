import { test, expect } from "@playwright/test";
import { PageManager } from "../../pages/PageManager.js";

test("broker login and logout flow", async ({ page }) => {
  const pm = new PageManager(page);
  const login = pm.getLoginPage();

  await login.goto(process.env.B2B_BASE_URL);
  await login.login(process.env.B2B_EMAIL, process.env.B2B_PASSWORD);
  await login.logout();

  await expect(
    page.getByRole("heading", { name: "1Welcome back!" }),
  ).toBeVisible();
});
