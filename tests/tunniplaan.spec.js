import { test, expect } from "@playwright/test";

const PAGE_URL = "https://siseveeb.voco.ee/veebivormid/tunniplaan";
const PAGE_URL2 = "https://siseveeb.voco.ee/";


test("Open VS24 tunniplaan and take screenshot", async ({ page }) => {
	await page.goto(PAGE_URL);
	await page.getByRole("link", { name: "VS24" }).click();
	await expect(page.locator(".chosen-single").getByText("VS24")).toBeVisible();
	await page.screenshot({ path: "vs24_tunniplaan.png", fullPage: true });
});


const teachers = ["Valvas, Aly", "Vaabel, Maret", "Frolov, Max"];

for (const teacher of teachers) {
	test(`Open ${teacher} timetable`, async ({ page }) => {
		await page.goto(PAGE_URL);
		await page.locator("#ui-id-2").click();
		await page.waitForTimeout(1000);
		await page.getByRole("link", { name: teacher }).click();
		await page.waitForTimeout(2000);
		const fileName = teacher.replace(/, /g, "_").toLowerCase() + "_tunniplaan.png";
		await page.screenshot({ path: fileName, fullPage: true });
	});
}


test("Measure page load time", async ({ page }) => {
	const start = performance.now();
	await page.goto(PAGE_URL);
	const end = performance.now();
	const loadTime = end - start;
	console.log(`Page load time: ${loadTime.toFixed(2)} ms`);
	expect(loadTime).toBeLessThan(5000); // 5s piirang
});


test("vale parooliga sisselogimine kuvab õige veateate", async ({ page }) => {
  await page.goto("https://siseveeb.voco.ee/");

  // Täida väljad
  await page.locator("#Kasutajatunnus_id").fill("ValeKasutaja");
  await page.locator("#Parool_id").fill("ValeParool");

  // Vajuta Sisene nuppu
  await page.locator("#Sisene_id").click();

  // Leia täpne veateade
  const error = page.locator('span', { hasText: 'Kasutajatunnus või parool on vale(d)' });
  await expect(error).toBeVisible({ timeout: 5000 });

  // Tee screenshot
  await page.screenshot({ path: "vale_parool.png", fullPage: true });
});