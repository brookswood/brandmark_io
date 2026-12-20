import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";
import { PNG } from "pngjs";
import jsQR from "jsqr";
import { unzipSync } from "fflate";
import { PDFDocument } from "pdf-lib";

const button = (page, name) => page.getByRole("button", { name, exact: true });
const click = (p, n) => button(p, n).first().click({ timeout: 4500 });
async function file(page, name) {
  const [dl] = await Promise.all([
    page.waitForEvent("download", { timeout: 7000 }),
    click(page, name),
  ]);
  return readFile(await dl.path());
}
const errors = new WeakMap();
test.beforeEach(async ({ page, baseURL }) => {
  errors.set(page, []);
  page.on("pageerror", (e) => errors.get(page).push(e.message));
  page.on("request", (req) => {
    if (req.url().startsWith("http") && !req.url().startsWith(baseURL))
      errors.get(page).push(req.url());
  });
});
test.afterEach(async ({ page }) => {
  expect(errors.get(page)).toEqual([]);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    ),
  ).toBeLessThanOrEqual(1);
});

test("brief to variants, edits, saved designs and outlined exports", async ({
  page,
}) => {
  await page.goto("/");
  await page.getByText("Create my logo").first().click();
  await expect(button(page, "Next")).toBeDisabled();
  await page.getByPlaceholder("Brand name").fill("Onda");
  await page.getByPlaceholder("Slogan (Optional)").fill("A world of sound");
  await click(page, "Next");
  await page.getByPlaceholder("Keywords").fill("music, wave");
  await click(page, "Next");
  await click(page, "Vibrant");
  await click(page, "Create logos");
  await click(page, "Next logo");
  await click(page, "Previous logo");
  await click(page, "Grid View");
  await expect(page.locator(".grid article")).toHaveCount(18);
  await click(page, "Generate more");
  await expect(page.locator(".grid article")).toHaveCount(30);
  await click(page, "Carousel View");
  await click(page, "Variants");
  await click(page, "Icon Variants");
  await click(page, "Font Variants");
  await page.locator("article button").first().click();
  const input = page.getByLabel("Title", { exact: true });
  await input.fill("Onda Studio");
  await click(page, "Undo");
  await expect(input).toHaveValue("Onda");
  await click(page, "Redo");
  await click(page, "Side");
  await click(page, "Save");
  await page.goto("/saved");
  await expect(button(page, "Edit Onda Studio 1")).toBeVisible();
  await page.reload();
  await click(page, "Edit Onda Studio 1");
  await click(page, "Brand kit");
  await click(page, "Logo files Export for web and print");
  await click(page, "Inverse");
  await page.getByRole("checkbox").check();
  const svg = (await file(page, "SVG")).toString();
  expect(svg).toContain("<path");
  expect(svg).not.toMatch(/<text|<rect|NaN|Infinity/);
  const png = PNG.sync.read(await file(page, "PNG"));
  expect(png.width).toBe(2400);
  expect(png.data[3]).toBe(0);
  expect(png.data.some((v, i) => i % 4 === 3 && v === 255)).toBeTruthy();
  const pdf = await PDFDocument.load(await file(page, "PDF"));
  expect(pdf.getPages()[0].getWidth()).toBe(800);
  expect(
    Object.keys(unzipSync(await file(page, "Download vector kit (.zip)"))),
  ).toHaveLength(10);
});
test("kit assets, QR decoding and safe HTML", async ({ page }) => {
  await page.goto("/brandkit/demo");
  await click(page, "QR code");
  await page.getByPlaceholder("Text or URL").fill("https://example.org/brand");
  const png = PNG.sync.read(await file(page, "PNG"));
  expect(
    jsQR(new Uint8ClampedArray(png.data), png.width, png.height)?.data,
  ).toBe("https://example.org/brand");
  await click(page, "Websites");
  await page.getByLabel("Heading").fill("<script>hello</script>");
  const html = (await file(page, "HTML")).toString();
  expect(html).toContain("&lt;script&gt;");
  expect(html).not.toContain("<script>");
  await click(page, "Business cards");
  await page.getByLabel("Name", { exact: true }).fill("Robin");
  await click(page, "Save details");
  await click(page, "Invoices");
  await click(page, "Business cards");
  await expect(page.getByLabel("Name", { exact: true })).toHaveValue("Robin");
  expect(PNG.sync.read(await file(page, "PNG")).height).toBe(600);
  await click(page, "Animations");
  expect((await file(page, "Animated SVG")).toString()).toContain("<animate");
});
test("icon prompts and templates", async ({ page }) => {
  await page.goto("/create-icon");
  await click(page, "Music studio");
  await click(page, "Generate");
  await expect(page.locator("article")).toHaveCount(12);
  await click(page, "Edit Icon 2");
  await expect(
    page.getByRole("heading", { name: "Icon designer" }),
  ).toBeVisible();
  expect((await file(page, "SVG")).toString()).toContain("480 480");
  await page.goto("/templates");
  await page.getByPlaceholder("Search by keyword...").fill("leaf");
  await expect(page.locator("article")).toHaveCount(1);
});

test("dragging an element updates outlined SVG and reset restores it", async ({
  page,
}) => {
  await page.goto("/design");
  const shape = page.locator('path[data-layer="symbol"]');
  await expect(shape).toBeVisible();
  const before = await shape.getAttribute("transform");
  const hit = await shape.evaluate((el) => {
    const box = el.getBoundingClientRect();
    for (let x = Math.round(box.x + box.width / 2); x < box.right; x += 2)
      for (let y = Math.round(box.y + box.height / 2); y < box.bottom; y += 2)
        if (
          [-1, 0, 1].every(
            (offset) => document.elementFromPoint(x, y + offset) === el,
          )
        )
          return { x, y };
  });
  await page.mouse.move(hit.x, hit.y);
  await page.mouse.down();
  await page.mouse.move(hit.x + 25, hit.y + 10, { steps: 5 });
  await page.mouse.up();
  await expect(shape).not.toHaveAttribute("transform", before);
  const after = await shape.getAttribute("transform");
  expect((await file(page, "SVG")).toString()).toContain(after);
  await click(page, "Reset position");
  await expect(shape).toHaveAttribute("transform", before);
});
