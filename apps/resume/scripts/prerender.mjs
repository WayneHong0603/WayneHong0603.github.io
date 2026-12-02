import { readFile, writeFile } from "node:fs/promises";
import { render } from "../.ssr/entry-server.js";

const template = await readFile(
  new URL("../dist/index.html", import.meta.url),
  "utf8",
);
const markup = await render();
const marker = '<div id="app"></div>';
if (!template.includes(marker)) throw new Error("Missing application root");
await writeFile(
  new URL("../dist/index.html", import.meta.url),
  // A function replacement keeps "$&" style sequences in the markup literal.
  template.replace(marker, () => `<div id="app">${markup}</div>`),
);
console.log(
  "Prerendered full resume content for fast first paint and search indexing.",
);
