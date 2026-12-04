// Renders og.html to assets/og.png, the image shown when a page is shared.
// From this folder: npm install && npx playwright install chromium && npm run render
import { statSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";

const template = new URL("og.html", import.meta.url).href;
const output = fileURLToPath(new URL("../../assets/og.png", import.meta.url));

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(template, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);

const fontLoaded = await page.evaluate(() =>
  [...document.fonts].some((font) => font.family.includes("IBM Plex Sans") && font.status === "loaded")
);
if (!fontLoaded) {
  await browser.close();
  throw new Error("IBM Plex Sans did not load. Check your connection and try again.");
}

await page.screenshot({ path: output });
await browser.close();
console.log(`Wrote ${output} (${Math.round(statSync(output).size / 1024)}KB)`);
