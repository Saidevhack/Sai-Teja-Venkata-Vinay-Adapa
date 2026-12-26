import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { gzipSync } from "node:zlib";

const html = await readFile("dist/index.html", "utf8");
assert.equal((html.match(/<h1\b/g) || []).length, 1, "Exactly one prerendered main heading required");
assert.ok(html.includes("Full-Stack &amp; Backend Engineer"), "Prerendered portfolio positioning missing");
const sectionIds = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map((match) => match[1]);
assert.deepEqual(sectionIds, ["home", "projects", "about", "experience", "contact"], "Unexpected main sections or section order");
assert.ok(!html.includes("/src/assets/"), "Development asset URLs leaked into release HTML");
assert.ok(!html.includes("rotate(undefined"), "Invalid SVG rotate(undefined) found in prerendered HTML");
assert.ok(html.includes('<link rel="canonical" href="https://www.saitejaadapa.me/"'), "Canonical link missing or unexpected");
assert.ok(html.includes('property="og:image" content="https://www.saitejaadapa.me/portfolio-share.jpg"'), "og:image missing or unexpected");
const ldMatch = html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/);
assert.ok(ldMatch, "JSON-LD structured data script missing");
const ldJson = JSON.parse(ldMatch[1]);
const graph = ldJson["@graph"] || [];
assert.ok(graph.some((node) => node["@type"] === "WebSite"), "JSON-LD WebSite node missing");
assert.ok(graph.some((node) => node["@type"] === "ProfilePage"), "JSON-LD ProfilePage node missing");
const person = graph.find((node) => node["@type"] === "Person");
assert.ok(person, "JSON-LD Person node missing");
assert.ok(Array.isArray(person.alternateName) && person.alternateName.length >= 3, "Person.alternateName should list name variants");
assert.ok(Array.isArray(person.sameAs) && person.sameAs.length >= 4, "Person.sameAs should include social profiles");
const robotsTxt = await readFile("dist/robots.txt", "utf8");
assert.ok(robotsTxt.includes("Sitemap: https://www.saitejaadapa.me/sitemap.xml"), "robots.txt missing sitemap URL");
const sitemapXml = await readFile("dist/sitemap.xml", "utf8");
assert.ok(sitemapXml.includes("<loc>https://www.saitejaadapa.me/</loc>"), "sitemap.xml missing canonical URL");
assert.ok(sitemapXml.includes("<lastmod>"), "sitemap.xml missing lastmod");
const llmsTxt = await readFile("dist/llms.txt", "utf8");
assert.ok(/^# /m.test(llmsTxt), "llms.txt must contain an H1 header");
const ardJson = JSON.parse(await readFile("dist/.well-known/ard.json", "utf8"));
assert.equal(ardJson.specVersion, "1.0", "ard.json specVersion must be 1.0");
assert.ok(Array.isArray(ardJson.entries) && ardJson.entries.length > 0, "ard.json must contain entries");
assert.ok(!ardJson.entries.some((entry) => entry.type === "text/html"), "ard.json must not use invalid text/html media type");
const notFoundHtml = await readFile("dist/404.html", "utf8");
assert.ok(/<meta\s+name="robots"\s+content="noindex"\s*\/?>/i.test(notFoundHtml), "dist/404.html must include robots noindex meta tag");
const vercelConfig = JSON.parse(await readFile("vercel.json", "utf8"));
assert.ok(!(vercelConfig.rewrites || []).some((rule) => rule.source === "/(.*)"), "vercel.json must not contain catch-all rewrite");
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
assert.equal(new Set(ids).size, ids.length, "Duplicate HTML IDs");
for (const match of html.matchAll(/href="#([^"]+)"/g)) assert.ok(ids.includes(match[1]), `Missing anchor ${match[1]}`);
for (const match of html.matchAll(/(?:src|href)="\/(?:Sai-Teja-Venkata-Vinay-Adapa\/)?([^/"#?][^"#?]*)"/g)) {
  assert.ok(!match[1].includes(".."), "Asset path escapes dist");
  await stat(`dist/${match[1]}`);
}
const manifest = JSON.parse(await readFile("dist/.vite/manifest.json", "utf8"));
let initialBytes = 0;
const seen = new Set();
async function measure(key) {
  if (seen.has(key)) return;
  seen.add(key);
  const chunk = manifest[key];
  if (!chunk) return;
  if (chunk.file.endsWith(".js")) initialBytes += gzipSync(await readFile(`dist/${chunk.file}`)).length;
  for (const dependency of chunk.imports || []) await measure(dependency);
}
for (const [key, chunk] of Object.entries(manifest)) if (chunk.isEntry) await measure(key);
assert.ok(initialBytes <= 250 * 1024, `Initial JavaScript exceeds 250 KiB gzip: ${initialBytes}`);
for (const chunk of Object.values(manifest)) {
  if (chunk.file.endsWith(".js")) {
    const bytes = gzipSync(await readFile(`dist/${chunk.file}`)).length;
    assert.ok(bytes <= 250 * 1024, `Chunk exceeds 250 KiB gzip: ${chunk.file}`);
  }
}
console.log(`Release content, anchors, assets, and budgets passed. Initial JavaScript: ${(initialBytes / 1024).toFixed(1)} KiB gzip.`);
