import { expect, test } from "@playwright/test";

test("desktop ToC có thể điều hướng đến section", async ({ page }) => {
  await page.setViewportSize({ width: 1366, height: 900 });
  await page.goto("/");

  const toc = page.getByRole("navigation", { name: "Mục lục bài viết" });
  const firstLink = toc.locator("a[href^='#']").first();
  const href = await firstLink.getAttribute("href");
  await firstLink.click();

  const decodedHash = await page.evaluate(() => decodeURIComponent(window.location.hash));
  expect(decodedHash).toBe(href ?? decodedHash);
  if (href) {
    await expect(page.locator(href)).toBeVisible();
  }
});

test("citation dẫn đúng đến nguồn và có backlink ngược", async ({ page }) => {
  await page.goto("/");

  const citation = page.locator("#article-content sup.citation-ref a").first();
  await expect(citation).toBeVisible();
  const refHref = await citation.getAttribute("href");
  await citation.click();

  if (refHref) {
    await expect(page).toHaveURL(new RegExp(`${refHref.replace("#", "#")}`));
    await expect(page.locator(refHref)).toBeVisible();
  }

  const backLink = page.locator(".reference-list a[href^='#cite-']").first();
  await expect(backLink).toBeVisible();
  const citeHref = await backLink.getAttribute("href");
  await backLink.click();

  if (citeHref) {
    await expect(page).toHaveURL(new RegExp(`${citeHref.replace("#", "#")}`));
    await expect(page.locator(citeHref)).toBeVisible();
  }
});

test("mobile có TOC nổi ở góc màn hình và điều hướng được", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");

  const openButton = page.getByRole("button", { name: "Mở mục lục" });
  await expect(openButton).toBeVisible();
  await openButton.click();

  const panelNav = page.getByRole("navigation", { name: "Mục lục bài viết" });
  await expect(panelNav).toBeVisible();

  const firstLink = panelNav.locator("a[href^='#']").first();
  const href = await firstLink.getAttribute("href");
  await firstLink.click();

  await expect(page.getByRole("button", { name: "Mở mục lục" })).toBeVisible();
  const decodedHash = await page.evaluate(() => decodeURIComponent(window.location.hash));
  expect(decodedHash).toBe(href ?? decodedHash);
});
