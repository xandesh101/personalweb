// Writes one finished HTML file per page, so every link opens directly on any
// static host and crawlers can read the text without running JavaScript.
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const { pages, render, siteUrl } = await import(pathToFileURL(join(root, ".ssr/render.js")));

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const template = (await readFile(join(root, "dist/index.html"), "utf8")).replace(
  /\s*<script type="module"[^>]*><\/script>/,
  "",
);

for (const page of pages) {
  const url = siteUrl + page.path;
  const missing = page.path === "/404";
  const head = [
    `<title>${esc(page.title)}</title>`,
    `<meta name="description" content="${esc(page.description)}" />`,
    missing
      ? `<meta name="robots" content="noindex" />`
      : `<link rel="canonical" href="${url}" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${url}" />
    <meta property="og:title" content="${esc(page.title)}" />
    <meta property="og:description" content="${esc(page.description)}" />
    <meta property="og:image" content="${siteUrl}/og.png" />
    <meta name="twitter:card" content="summary_large_image" />`,
  ].join("\n    ");
  const html = template
    .replace(/<!--head-->[\s\S]*<!--\/head-->/, () => head)
    .replace('<div id="root"></div>', () => `<div id="root">${render(page.path)}</div>`);
  const file = missing ? "404.html" : join(page.path, "index.html");
  const out = join(root, "dist", file);
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, html);
  console.log("wrote", file);
}

const urls = pages.filter((p) => p.path !== "/404").map((p) => `<url><loc>${siteUrl}${p.path}</loc></url>`);
await writeFile(
  join(root, "dist/sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.join("")}</urlset>\n`,
);

// The pages are static, so the client bundle that Vite emitted is not needed.
const { readdir } = await import("node:fs/promises");
for (const f of await readdir(join(root, "dist/assets"))) {
  if (f.endsWith(".js")) await rm(join(root, "dist/assets", f));
}
await rm(join(root, ".ssr"), { recursive: true, force: true });
