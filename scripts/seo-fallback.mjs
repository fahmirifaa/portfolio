import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { profile, about, skillGroups, projects, timeline, certifications } from "../src/data.js";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");
const site = "https://ahmadfahmirifafahrurozi.web.id";

const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const fallback = `
    <div id="seo-fallback">
      <h1>${esc(profile.headline)}</h1>
      <p>${esc(profile.name)} — ${esc(profile.location)}</p>
      <p>${esc(profile.intro)}</p>
      <h2>Tentang</h2>
      ${about.paragraphs.map((p) => `<p>${esc(p)}</p>`).join("\n      ")}
      <h2>Keahlian</h2>
      ${skillGroups
        .map(
          (g) => `<section><h3>${esc(g.title)}</h3><ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul></section>`,
        )
        .join("\n      ")}
      <h2>Proyek</h2>
      ${projects
        .map(
          (p) =>
            `<article><h3>${esc(p.title)}</h3><p>${esc(p.type)}</p><p>${esc(p.description)}</p>${
              p.result ? `<p>Hasil: ${esc(p.result)}</p>` : ""
            }</article>`,
        )
        .join("\n      ")}
      <h2>Riwayat</h2>
      ${timeline
        .map((t) => `<article><h3>${esc(t.title)}</h3><p>${esc(t.period)}</p><p>${esc(t.description)}</p></article>`)
        .join("\n      ")}
      <h2>Sertifikat yang saya raih</h2>
      ${certifications
        .map((c) => `<article><h3>${esc(c.name)}</h3><p>${esc(c.issuer)} - ${esc(c.issued)}${c.credentialId ? ` - ID ${esc(c.credentialId)}` : ""}</p></article>`)
        .join("\n      ")}
      <h2>Kontak</h2>
      <p>Email: <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p>
    </div>`;

const htmlPath = path.join(dist, "index.html");
const html = await readFile(htmlPath, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("Root div tidak ditemukan di dist/index.html");
await writeFile(htmlPath, html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`));

const today = new Date().toISOString().slice(0, 10);

// Generate sitemap with all projects + root + about + skills + contact
const projectUrls = projects
  .map(
    (p) => `  <url>\n    <loc>${site}/#project-${p.slug}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>weekly</changefreq>\n    <priority>0.8</priority>\n  </url>`,
  )
  .join("\n");

const otherUrls = `
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
  <url>
    <loc>${site}/#about</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
  </url>
  <url>
    <loc>${site}/#skills</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.8</priority>
  </url>
  <url>
    <loc>${site}/#contact</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>`;

await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${projectUrls}${otherUrls}\n</urlset>\n`,
);

console.log(`SEO fallback: ${projects.length} proyek, ${timeline.length} riwayat — ${today}`);
console.log("Sitemap generated with", projects.length, "project URLs + 4 other pages");
