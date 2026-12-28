import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { exhibits } from "../app/exhibits.ts";
import { destinations } from "../app/catalog.ts";

const output = new URL("../publishing/the-little-internet-museum/out/", import.meta.url);
const html = (relative) => readFileSync(new URL(relative, output), "utf8");

test("public export includes every main route and a helpful 404", () => {
  for (const { href } of destinations) {
    assert.match(html(href === "/" ? "index.html" : `${href.slice(1)}/index.html`), /<h1\b/);
  }
  assert.ok(existsSync(new URL("404.html", output)));
  assert.ok(!existsSync(new URL("stitch-reference/", output)));
  assert.ok(!existsSync(new URL(".env", output)));
});

test("all 15 public exhibit routes contain original links and their actual local images", () => {
  assert.equal(exhibits.length, 15);
  for (const exhibit of exhibits) {
    const page = html(`exhibits/${exhibit.slug}/index.html`);
    assert.ok(page.includes(`href="${exhibit.originalUrl}"`), exhibit.id);
    assert.ok(page.includes(`src="${exhibit.artwork.preview.src}"`), exhibit.id);
    assert.ok(existsSync(new URL(exhibit.artwork.preview.src.slice(1), output)), exhibit.id);
    assert.ok(page.includes('rel="noopener noreferrer"'), exhibit.id);
    assert.ok(!page.includes("/_next/image?"), `${exhibit.id} must not require an image server`);
    assert.ok(!page.includes('href="http://localhost:'), exhibit.id);
  }
});

test("public discovery metadata uses the registered public origin", () => {
  const origin = "https://the-little-internet-museum.jazzymyrrh4096.chatgpt.site";
  assert.ok(html("robots.txt").includes(origin + "/sitemap.xml"));
  const sitemap = html("sitemap.xml");
  for (const { slug } of exhibits) assert.ok(sitemap.includes(origin + "/exhibits/" + slug + "/"), slug);
});
