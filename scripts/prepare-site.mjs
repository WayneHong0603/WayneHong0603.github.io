import { cp, mkdir, readFile, rm } from "node:fs/promises";

const root = new URL("../", import.meta.url);
const output = new URL("dist/", root);
const resume = new URL("apps/resume/dist/", root);
const html = await readFile(new URL("index.html", resume), "utf8");

if (!html.includes('<div id="app"><div class="site-shell"') ||
    !html.includes("/resume/assets/")) {
  throw new Error("Build the prerendered /resume/ application first.");
}

await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
await cp(new URL("static/", root), output, { recursive: true });
await cp(resume, new URL("resume/", output), { recursive: true });
console.log("Prepared dist/ with the existing homepage and /resume/ website.");
