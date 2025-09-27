// src/scripts/sitemap.mjs
import { writeFile } from "node:fs/promises";

const ORIGIN = "https://km-video.ru";
const ROUTES = ["/", "/advantages", "/services", "/mortgage-calculator", "/partnership", "/contact"];
const today = new Date().toISOString().slice(0,10);

const urls = ROUTES.map(loc => `
  <url>
    <loc>${ORIGIN}${loc === "/" ? "/" : loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${loc === "/" ? "daily" : "monthly"}</changefreq>
    <priority>${loc === "/" ? "1.0" : "0.8"}</priority>
  </url>`).join("");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}
</urlset>`;

try {
  await writeFile("dist/sitemap.xml", xml, "utf-8");
  console.log("[sitemap] dist/sitemap.xml updated");
} catch (error) {
  console.error("[sitemap] Error:", error);
}
