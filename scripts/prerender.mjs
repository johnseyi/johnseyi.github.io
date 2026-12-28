// Writes the rendered page into dist/index.html, so it is readable before JavaScript loads.
import { readFileSync, rmSync, writeFileSync } from "node:fs";

const { render } = await import("../dist/.prerender/prerender.js");
const page = new URL("../dist/index.html", import.meta.url);
const html = readFileSync(page, "utf8");
const slot = '<div id="root"></div>';
if (!html.includes(slot)) throw new Error("dist/index.html has no empty #root to fill");

writeFileSync(page, html.replace(slot, () => `<div id="root">${render()}</div>`));
rmSync(new URL("../dist/.prerender", import.meta.url), { recursive: true });
