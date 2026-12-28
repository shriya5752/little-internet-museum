import test from "node:test";
import assert from "node:assert/strict";

const origin = process.env.MUSEUM_TEST_ORIGIN ?? "http://localhost:3000";
const pages = [
  ["/", "A museum of things worth getting"],
  ["/rooms", "Choose a room"],
  ["/archive", "Search the Collection"],
  ["/curators-notes", "About the Museum"],
  ["/saved", "Saved Websites"],
  ["/rabbit-hole", "Discovery Trail"],
  ["/submit", "Curiosity Notebook"],
];

test("every mobile menu destination serves its own page and all seven links", async () => {
  for (const [path, title] of pages) {
    const response = await fetch(new URL(path, origin), { signal: AbortSignal.timeout(60000) });
    assert.equal(response.status, 200, path);
    const html = await response.text();
    const heading = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/)?.[1];
    assert.ok(heading?.includes(title), `${path} should show ${title}`);
    const menu = html.match(/<nav\b[^>]*aria-label="Mobile museum"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(menu, `${path} needs the mobile menu`);
    const links = [...menu.matchAll(/<a\b[^>]*href="([^"]+)"/g)].map((match) => match[1]);
    assert.deepEqual(new Set(links), new Set(pages.map(([href]) => href)), path);
  }
});

test("four added exhibit pages serve real previews and safe original links", async () => {
  const additions = [
    ["silk", "https://weavesilk.com/"],
    ["earth-nullschool", "https://earth.nullschool.net/"],
    ["slow-roads", "https://slowroads.io/"],
    ["evolution-of-trust", "https://ncase.me/trust/"],
  ];
  for (const [slug, original] of additions) {
    const response = await fetch(new URL(`/exhibits/${slug}`, origin), { signal: AbortSignal.timeout(60000) });
    assert.equal(response.status, 200, slug);
    const html = await response.text();
    assert.ok(html.includes(`href="${original}"`), `${slug} needs its original link`);
    assert.ok(html.includes("Visit Original"), slug);
    assert.ok(html.includes("target=\"_blank\""), slug);
    assert.ok(html.includes(`site-previews%2F${slug}.jpg`) || html.includes(`/site-previews/${slug}.jpg`), `${slug} needs its image`);
    const image = await fetch(new URL(`/site-previews/${slug}.jpg`, origin));
    assert.equal(image.status, 200, slug);
    assert.match(image.headers.get("content-type"), /image\/jpeg/);
    assert.ok((await image.arrayBuffer()).byteLength > 1000);
  }
});
