import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("vercel.json does not define a catch-all SPA rewrite", async () => {
  const vercelConfig = JSON.parse(await readFile("vercel.json", "utf8"));
  const rewrites = vercelConfig.rewrites || [];
  const hasCatchAll = rewrites.some(
    (rule) => rule.source === "/(.*)" && rule.destination === "/index.html"
  );
  assert.equal(hasCatchAll, false, "Catch-all rewrite causes soft-404 on unknown routes");
  assert.ok(Array.isArray(vercelConfig.headers) && vercelConfig.headers.length > 0, "Security headers must remain intact");
});

test("public/404.html exists with noindex and return link", async () => {
  const html = await readFile("public/404.html", "utf8");
  assert.match(html, /<meta\s+name="robots"\s+content="noindex"\s*\/?>/i, "404.html must include robots noindex meta tag");
  assert.match(html, /<title>Page Not Found \| Sai Teja Adapa<\/title>/i, "404.html title mismatch");
  assert.match(html, /href="\/"/, "404.html must link back to /");
});

test("public/.well-known/ard.json uses valid standard discovery media types", async () => {
  const ardJson = JSON.parse(await readFile("public/.well-known/ard.json", "utf8"));
  assert.equal(ardJson.specVersion, "1.0", "specVersion must be 1.0");
  assert.ok(Array.isArray(ardJson.entries) && ardJson.entries.length >= 1, "At least one entry required");
  for (const entry of ardJson.entries) {
    assert.notEqual(entry.type, "text/html", `Invalid ARD media type text/html on ${entry.identifier}`);
    if (entry.url?.endsWith("/llms.txt")) {
      assert.equal(
        entry.type,
        'text/markdown; profile="urn:air:agent-skills"',
        "llms.txt entry must include required ARD profile parameter"
      );
    }
  }
});

test("index.html noscript includes identity summary and verified profile links", async () => {
  const html = await readFile("index.html", "utf8");
  const bodyMatch = html.match(/<body\b[^>]*>([\s\S]*?)<\/body>/i);
  assert.ok(bodyMatch, "index.html must include a <body>");
  const noscriptMatch = bodyMatch[1].match(/<noscript>([\s\S]*?)<\/noscript>/i);
  assert.ok(noscriptMatch, "index.html body must include a <noscript> block");
  const noscript = noscriptMatch[1];
  for (const expected of [
    "Sai Teja Adapa",
    "Sai Teja Venkata Vinay Adapa",
    "Saidevhack",
    "https://github.com/Saidevhack",
    "https://www.linkedin.com/in/saidevhack/",
    "https://huggingface.co/Saidevhack",
    "https://leetcode.com/u/22A31A0525/",
    "mailto:teja90226@gmail.com",
  ]) {
    assert.ok(noscript.includes(expected), `<noscript> missing ${expected}`);
  }
});
