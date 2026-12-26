// Renders the hotel scene, Open Graph image and app icon. Needs Playwright (npx playwright) and is only
// used when the artwork changes; the site itself does not depend on it.
import fs from "node:fs";
import path from "node:path";
import { scene, windows } from "./hotel-scene.mjs";
import { scene as redScene } from "./hotel-scene-red.mjs";

const { chromium } = await import(process.env.PLAYWRIGHT_PATH || "playwright");
const __dirname = import.meta.dirname;

const font = fs.readFileSync(path.join(__dirname, "../node_modules/@fontsource-variable/playfair-display/files/playfair-display-latin-wght-normal.woff2")).toString("base64");
const face = `<style>@font-face{font-family:"Playfair Display Variable";src:url(data:font/woff2;base64,${font});font-weight:400 900}body{margin:0;overflow:hidden;background:#34141b}</style>`;
const browser = await chromium.launch({ executablePath: process.env.CHROME_PATH || undefined, args: ["--no-sandbox"] });
const out = path.join(__dirname, "../public/images");
const shot = async (html, width, height, file, type) => {
  const page = await browser.newPage({ viewport: { width, height } });
  await page.setContent(face + html); await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: file, type, ...(type === "jpeg" ? { quality: 88 } : {}) }); await page.close();
};
await shot(scene(), 2400, 1350, path.join(out, "hotel.png"), "png");
await shot(redScene(), 2400, 1350, path.join(out, "hotel-red.png"), "png");
// The share image and the icons use the default colour, wine red.
const small = redScene({ lights: true }).replace('width="2400" height="1350"', 'width="1200" height="675"');
await shot(`<div style="position:relative;width:1200px;height:630px">${small}<div style="position:absolute;inset:0;background:linear-gradient(90deg,#280e12d9,#280e1200 62%)"></div><div style="position:absolute;left:72px;top:172px;color:#f1ebdd;font-family:'Playfair Display Variable'"><div style="font-size:76px;line-height:1.12;letter-spacing:1px">Metawee<br>Maithong</div><div style="font:400 25px/1.5 'Playfair Display Variable';color:#c2b3ac;margin-top:14px">Personal Developer Portfolio</div></div></div>`, 1200, 630, path.join(out, "share-metawee-red.jpg"), "jpeg");
const icon = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="10" fill="#34141b"/><path d="M20 54V25a12 12 0 0 1 24 0v29z" fill="#ead7b0"/><path d="M20 54V25a12 12 0 0 1 3-8c2 14 1 27-1 37zM44 54V25a12 12 0 0 0-3-8c-2 14-1 27 1 37z" fill="#7f2130"/><path d="M32 13v41M20 32h24" stroke="#34141b" stroke-width="2.5"/></svg>`;
fs.writeFileSync(path.join(__dirname, "../src/app/icon.svg"), icon);
await shot(icon.replace("<svg", '<svg width="180" height="180"'), 180, 180, path.join(__dirname, "../src/app/apple-icon.png"), "png");
console.log(JSON.stringify(windows));
await browser.close();
