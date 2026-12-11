import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { profile, about, skillGroups, projects, publications, timeline, certifications } from "../src/data.js";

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
          (g) =>
            `<section><h3>${esc(g.title)}</h3><ul>${g.items
              .map((i) => {
                const name = typeof i === "string" ? i : i.name;
                const level = typeof i === "string" ? "" : ` (${i.level}% estimasi pribadi)`;
                return `<li>${esc(name)}${esc(level)}</li>`;
              })
              .join("")}</ul></section>`,
        )
        .join("\n      ")}
      <h2>Proyek</h2>
      ${projects
        .map(
          (p) =>
            `<article><h3>${esc(p.title)}</h3><p>${esc(p.type)}</p><p>${esc(p.description)}</p>${
              p.result ? `<p>Hasil: ${esc(p.result)}</p>` : ""
            }${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">` : ""}</article>`,
        )
        .join("\n      ")}
      <h2>Publikasi</h2>
      ${publications.map(
        (p) =>
          `<article><h3>${esc(p.title)}</h3><p>${esc(p.journal)} · ${esc(p.volume)} · ${esc(p.date)} · ${esc(p.pages)}</p><p>${esc(p.authors)}</p>${p.description ? `<p>${esc(p.description)}</p>` : ""}${p.url ? `<p><a href="${esc(p.url)}" target="_blank">Baca PDF</a></p>` : ""}</article>`,
      ).join("\n      ")}
      <h2>Riwayat</h2>
      ${timeline
        .map((t) => `<article><h3>${esc(t.title)}</h3><p>${esc(t.period)}${t.type ? ` · ${esc(t.type)}` : ""}</p><p>${esc(t.description)}</p></article>`)
        .join("\n      ")}
      <h2>Sertifikat yang saya raih</h2>
      ${certifications
        .map((c) => `<article><h3>${esc(c.name)}</h3><p>${esc(c.issuer)} - ${esc(c.issued)}${c.credentialId ? ` - ID ${esc(c.credentialId)}` : ""}</p></article>`)
        .join("\n      ")}
      <h2>Kontak</h2>
      <p>Email: <a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></p>
      ${profile.campusEmail ? `<p>Email kampus: <a href="mailto:${esc(profile.campusEmail)}">${esc(profile.campusEmail)}</a></p>` : ""}
    </div>`;

const personSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${site}/#person`,
      name: profile.name,
      alternateName: profile.shortName,
      url: site,
      jobTitle: profile.headline,
      description: profile.intro,
      image: `${site}/${profile.photo}`,
      email: `mailto:${profile.email}`,
      alumniOf: { "@type": "CollegeOrUniversity", name: "UIN Sultan Maulana Hasanuddin Banten" },
      knowsAbout: skillGroups.flatMap((g) => g.items.map((i) => (typeof i === "string" ? i : i.name))),
      sameAs: [profile.github, profile.linkedin].filter(Boolean),
    },
    ...publications.map((p) => ({
      "@type": "ScholarlyArticle",
      headline: p.title,
      author: { "@id": `${site}/#person` },
      datePublished: "2026-04",
      isPartOf: { "@type": "Periodical", name: p.journal },
      pagination: p.pages.replace("hlm. ", ""),
      abstract: p.description,
      url: p.url || `${site}/${p.pdf}`,
    })),
  ],
};
const structuredData = `<script type="application/ld+json">${JSON.stringify(personSchema)}</script>`;

const htmlPath = path.join(dist, "index.html");
const html = await readFile(htmlPath, "utf8");
if (!html.includes('<div id="root"></div>')) throw new Error("Root div tidak ditemukan di dist/index.html");
let outHtml = html.replace('<div id="root"></div>', `<div id="root">${fallback}</div>`);
if (!outHtml.includes('application/ld+json')) outHtml = outHtml.replace("</head>", `  ${structuredData}\n  </head>`);
await writeFile(htmlPath, outHtml);

const today = new Date().toISOString().slice(0, 10);

// Satu halaman SPA: fragment (#about, #project-...) bukan URL terpisah bagi Google.
const otherUrls = `
  <url>
    <loc>${site}/</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>`;

await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nSitemap: ${site}/sitemap.xml\n`);
await writeFile(
  path.join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${otherUrls}\n</urlset>\n`,
);

console.log(`SEO fallback: ${projects.length} proyek, ${publications.length} publikasi, ${timeline.length} riwayat — ${today}`);
console.log("Sitemap generated with 1 root URL (SPA: fragments are same URL)");
