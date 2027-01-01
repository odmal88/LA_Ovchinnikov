// Run after npm run build. Inspect the exported HTML independently of the data model.
import assert from "node:assert/strict";
import { readFileSync, existsSync } from "node:fs";

const page = (route) => readFileSync("out" + route + "index.html", "utf8");
const main = (route) => page(route).match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
const links = (html) => Array.from(html.matchAll(/<a\b[^>]*?href="([^"]*)"[^>]*>/g), (match) => match[1]);
const cards = (html) => Array.from(html.matchAll(/<a\b[^>]*?\bid="(LO-\d+)"[^>]*>/g), (match) => {
  const href = links(match[0])[0];
  assert.ok(href, match[1]);
  return [match[1], href];
});
const root = "/works/motifs/";
const catalog = cards(main("/works/"));
const works = new Map(catalog);
assert.ok(works.size > 0);
assert.equal(works.size, catalog.length);
assert.equal(new Set(works.values()).size, catalog.length);
assert.ok(links(main("/")).includes(root));
const directory = main(root);
const groups = new Set(links(directory).filter((url) => url.startsWith(root) && url !== root));
assert.ok(groups.size > 0);
const membership = new Map();
for (const url of groups) {
  const html = main(url);
  const slug = url.split("/").at(-2);
  const entries = cards(html);
  assert.ok(entries.length > 0, url);
  assert.equal(new Map(entries).size, entries.length, url);
  for (const [id, href] of entries) {
    assert.equal(href, works.get(id) + "?motif=" + slug, id);
    if (!membership.has(id)) membership.set(id, new Set());
    membership.get(id).add(url);
  }
}
for (const [id, url] of works) {
  const html = main(url);
  const themes = links(html).filter((link) => link.startsWith(root));
  assert.ok(membership.has(id), id + " has no motifs");
  assert.deepEqual(new Set(themes), membership.get(id), id);
  assert.equal(themes.length, membership.get(id).size, id);
  for (const [, src] of html.matchAll(/<img\b[^>]*?\ssrc="(\/works\/[^"]+)"/g)) {
    assert.ok(existsSync("out" + src.split("?")[0]), src);
  }
}
const counts = Array.from(membership.values(), (s) => s.size);
console.log({
  works: works.size,
  groups: groups.size,
  links: counts.reduce((total, count) => total + count, 0),
  multiple: counts.filter((count) => count > 1).length,
});
