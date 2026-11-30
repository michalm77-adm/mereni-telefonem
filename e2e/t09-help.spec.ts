import { test, expect, type Page } from "@playwright/test";
import { makeTargetPhoto, pairPhone, project, SHEET_CORNERS, type Pt } from "./helpers";

// T09: every visible button, link and field has a help bubble; the guide opens from every page;
// photos can be loaded straight from the PC (customer's own photos).

const PERSPECTIVE: Pt[] = [
  { x: 700, y: 250 },
  { x: 1450, y: 380 },
  { x: 1450, y: 1290 },
  { x: 700, y: 1450 },
];

async function missing(page: Page, where: string): Promise<void> {
  const list = await page.evaluate(() => (window as unknown as { __helpMissing: () => string[] }).__helpMissing());
  if (process.env.DISCOVER) console.log(`MISSING ${where}: ${JSON.stringify(list)}`);
  else expect(list, `controls without help on ${where}`).toEqual([]);
}

async function clickPhoto(page: Page, p: Pt) {
  const svg = page.getByTestId("measure-svg");
  const box = (await svg.boundingBox())!;
  const s = box.width / Number(await svg.getAttribute("data-photo-width"));
  await page.mouse.click(box.x + p.x * s, box.y + p.y * s);
}

test("T09 help bubbles on every page, the guide, and photos loaded from the PC", async ({ browser, page, baseURL }) => {
  test.setTimeout(120_000);
  await page.setViewportSize({ width: 1600, height: 1200 });
  const shot = await makeTargetPhoto(browser, baseURL, { number: 4, quad: PERSPECTIVE });
  const { context, phone } = await pairPhone(browser, baseURL, page);
  await missing(phone, "phone");
  await expect(phone.getByTestId("guide-link")).toBeVisible();
  await context.close();

  // Photos from the PC: one usable, one that is not a photo at all
  await page.getByTestId("pc-photo-input").setInputFiles([
    { name: `[E2E] ${Date.now()} od zakaznika.jpg`, mimeType: "image/jpeg", buffer: shot.jpeg },
    { name: "faktura.pdf", mimeType: "application/pdf", buffer: Buffer.from("%PDF-1.4 not a photo") },
  ]);
  await expect(page.getByTestId("import-msg")).toContainText("Načteno fotek: 1.");
  await expect(page.getByTestId("import-msg")).toContainText("faktura.pdf");
  await expect(page.getByTestId("photo")).toHaveCount(1);
  await expect(page.getByTestId("photo")).toHaveAttribute("data-quality", "ok", { timeout: 30_000 });
  await expect(page.getByTestId("photo")).toContainText("Načteno z počítače");
  await missing(page, "PC desk");

  // Bubble: hover a button -> text above it; Esc closes
  await page.getByTestId("pc-photo-add").hover();
  await expect(page.locator("#help-tip")).toBeVisible();
  await expect(page.locator("#help-tip")).toContainText("zákazník");
  await page.keyboard.press("Escape");
  await expect(page.locator("#help-tip")).toBeHidden();

  // Measuring page and drawing a wall
  await page.getByRole("link", { name: /Měřit na fotce/ }).click();
  await missing(page, "measure");
  await page.getByRole("button", { name: "Vyznačit plochu" }).click();
  for (const corner of SHEET_CORNERS) await clickPhoto(page, project(shot.h!, corner));
  await missing(page, "measure – outline");
  await page.getByRole("button", { name: "Uzavřít plochu a rozmístit zařízení" }).click();
  await expect(page).toHaveURL(/#\/plocha\/\d+$/);
  await missing(page, "wall – level question");
  await page.getByRole("button", { name: /^Ano/ }).first().click();
  await page.getByRole("button", { name: /^Zásuvka/ }).click();
  await expect(page.getByTestId("device")).toHaveCount(1);
  await page.getByTestId("device-item").first().click();
  await missing(page, "wall with a device");

  // Guide from the wall page, printable, back again
  await page.getByTestId("guide-link").click();
  await expect(page).toHaveURL(/#\/navod$/);
  await expect(page.getByTestId("guide")).toContainText("Načíst fotky z počítače");
  await expect(page.getByRole("heading", { name: /Časté problémy/ })).toBeVisible();
  await missing(page, "guide");
  await page.getByRole("button", { name: "Zpět" }).click();
  await expect(page).toHaveURL(/#\/plocha\/\d+$/);

  await page.goto("/#/terce");
  await missing(page, "targets");
});
