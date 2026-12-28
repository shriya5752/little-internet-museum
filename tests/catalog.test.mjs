import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { connections, decodeIds, destinations, filterExhibits, surpriseExhibit } from "../app/catalog.ts";
import { exhibits } from "../app/exhibits.ts";

test("each navigation destination has a distinct App Router page", () => {
  assert.equal(new Set(destinations.map(({ href }) => href)).size, destinations.length);
  for (const { href } of destinations) {
    assert.ok(existsSync(new URL(`../app${href === "/" ? "" : href}/page.tsx`, import.meta.url)), href);
  }
});

test("saved IDs reject duplicates, malformed data, and missing exhibits", () => {
  assert.deepEqual(decodeIds('["radio-garden",7,"radio-garden","missing","spec-01"]'), ["radio-garden"]);
  assert.deepEqual(decodeIds("{"), []);
  assert.deepEqual(decodeIds('{"id":"spec-01"}'), []);
});

test("archive matches title, category, and description, and sorts by each column", () => {
  assert.ok(filterExhibits("all", "radio garden").some(({ id }) => id === "radio-garden"));
  assert.ok(filterExhibits("all", "science").some(({ id }) => id === "onezoom"));
  assert.ok(filterExhibits("all", "fractal").some(({ id }) => id === "onezoom"));
  assert.deepEqual(filterExhibits("science", "radio garden"), []);
  for (const key of ["title", "category", "accession"]) {
    const rows = filterExhibits("all", "", key);
    assert.ok(rows.every((row, index) => index === 0 || rows[index - 1][key].localeCompare(row[key]) <= 0));
  }
});

test("curated paths link to a different real exhibit and explain the connection", () => {
  for (const { id } of exhibits) {
    assert.ok(connections[id].reason);
    assert.notEqual(connections[id].id, id);
    assert.ok(exhibits.some((candidate) => candidate.id === connections[id].id));
  }
});

test("surprise reaches every exhibit before recycling and avoids immediate repeats", () => {
  const trail = [];
  while (trail.length < exhibits.length) {
    const { id } = surpriseExhibit(trail.at(-1), trail, () => 0);
    assert.ok(!trail.includes(id));
    trail.push(id);
  }
  assert.notEqual(surpriseExhibit(trail.at(-1), trail, () => 0).id, trail.at(-1));
});

import { rooms } from "../app/exhibits.ts";
import { galleryPresentation } from "../app/gallery-presentation.ts";

test("published websites have unique records and presentation; old sample saves are excluded", () => {
  assert.equal(exhibits.length, 15);
  for (const field of ["id", "slug", "accession"]) assert.equal(new Set(exhibits.map((item) => item[field])).size, exhibits.length);
  assert.equal(Object.keys(galleryPresentation).length, exhibits.length);
  assert.deepEqual(decodeIds('["spec-01","radio-garden","missing","radio-garden"]'), ["radio-garden"]);
  for (const item of exhibits) {
    assert.ok(!item.id.startsWith("spec-"));
    assert.ok(item.originalUrl && item.creator && item.verifiedOn);
    assert.notEqual(item.availability, "unverified");
    assert.ok(galleryPresentation[item.id]);
  }
});

test("all records have valid rooms, useful missions, art credits, and safe sources", () => {
  for (const item of exhibits) {
    assert.match(item.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.ok(rooms.some(({ id }) => id === item.room));
    assert.ok(item.mission.length > 20 && item.artwork.credit.length > 10);
    for (const url of [item.originalUrl, item.creator?.website, ...item.references.map((source) => source.url)].filter(Boolean)) {
      const parsed = new URL(url);
      assert.equal(parsed.protocol, "https:");
      assert.equal(parsed.username + parsed.password, "");
    }
    for (const relation of item.related) {
      assert.ok(exhibits.some(({ id }) => id === relation.id));
      assert.notEqual(relation.id, item.id);
      assert.ok(relation.reason.length > 10);
    }
    if (!item.permanent) {
      assert.ok(item.originalUrl && item.creator && item.verifiedOn);
      assert.ok(item.references.length);
    }
  }
});

test("new discoveries are searchable independently of the permanent gallery", () => {
  assert.ok(filterExhibits("all", "Radio Garden").some(({ id }) => id === "radio-garden"));
  assert.ok(filterExhibits("all", "fractal").some(({ id }) => id === "onezoom"));
  assert.equal(filterExhibits().length, exhibits.length);
});

test("website previews have local image files and source provenance or an honest fallback", () => {
  for (const item of exhibits) {
    const { preview } = item.artwork;
    assert.ok(preview, item.id + " needs a real preview image");
    assert.equal(item.artwork.kind, "screenshot");
    assert.match(preview.src, /^\/site-previews\/[a-z0-9-]+\.(?:jpg|png)$/);
    const bytes = readFileSync(new URL(`../public${preview.src}`, import.meta.url));
    assert.equal(bytes.subarray(0, preview.src.endsWith(".png") ? 8 : 3).toString("hex"), preview.src.endsWith(".png") ? "89504e470d0a1a0a" : "ffd8ff");
    assert.ok(bytes.length > 1000);
    assert.equal(new URL(preview.sourceUrl).hostname, new URL(item.originalUrl).hostname);
    if (preview.providedByUser) assert.equal(preview.capturedOn, undefined);
    else assert.match(preview.capturedOn, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(preview.alt.length > 30 && preview.width > 0 && preview.height > 0);
    assert.ok(!item.artwork.credit.includes("CSS illustration"));
  }
});

test("supplied discoveries participate in search, saving, and the discovery graph", () => {
  const supplied = ["paper-mono", "randoma11y", "lax-space", "ryo-lu"];
  assert.deepEqual(decodeIds(JSON.stringify(["radio-garden", ...supplied, "paper-mono"])), ["radio-garden", ...supplied]);
  for (const id of supplied) {
    const item = exhibits.find((entry) => entry.id === id);
    assert.ok(item && item.artwork.preview.providedByUser);
    assert.ok(filterExhibits("all", item.title).some((entry) => entry.id === id));
    assert.ok(exhibits.some((entry) => entry.related.some((relation) => relation.id === id)));
  }
});


test("editorial removals do not remain in saves, search, or discovery paths", () => {
  const retired = ["posthog", "stripe-bfcm", "stripe-press", "sf-ferry-departures"];
  assert.deepEqual(decodeIds(JSON.stringify([...retired, "radio-garden", "ryo-lu"])), ["radio-garden", "ryo-lu"]);
  for (const id of retired) {
    assert.ok(!exhibits.some((item) => item.id === id));
    assert.ok(!exhibits.some((item) => item.related.some((edge) => edge.id === id)));
  }
  assert.equal(exhibits.find(({ id }) => id === "ryo-lu").originalUrl, "https://os.ryo.lu/");
  for (const room of rooms) assert.ok(exhibits.some((item) => item.room === room.id), room.id);
});

test("four playful additions have original destinations and incoming discovery trails", () => {
  const additions = {
    silk: "https://weavesilk.com/",
    "earth-nullschool": "https://earth.nullschool.net/",
    "slow-roads": "https://slowroads.io/",
    "evolution-of-trust": "https://ncase.me/trust/",
  };
  for (const [id, url] of Object.entries(additions)) {
    const item = exhibits.find((entry) => entry.id === id);
    assert.ok(item, id);
    assert.equal(item.originalUrl, url);
    assert.ok(item.artwork.preview.capturedOn);
    assert.ok(filterExhibits("all", item.title).some((entry) => entry.id === id));
    assert.ok(exhibits.some((entry) => entry.related[0].id === id), `${id} must be reachable through Go Deeper`);
    assert.ok(item.related.length >= 2);
  }
  assert.deepEqual(decodeIds(JSON.stringify(["ryo-lu", ...Object.keys(additions), "radio-garden"])), ["ryo-lu", ...Object.keys(additions), "radio-garden"]);
});
