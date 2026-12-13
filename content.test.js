// Run with: node --test
// Checks content.js for data mistakes that would break any of the index-*.html variants.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

// content.js declares top-level consts for the browser; evaluate it and pull them out.
const src = fs.readFileSync(path.join(__dirname, "content.js"), "utf8");
const { UI, HERO, SETS } = vm.runInNewContext(src + "\n;({ UI, HERO, SETS })");

const PHOTOS_DIR = path.join(__dirname, "photos");
const allPhotos = SETS.flatMap(s => s.photos.map(p => ({ set: s.id, ...p })));

function assertBilingual(obj, where) {
  for (const lang of ["en", "fr"]) {
    assert.equal(typeof obj?.[lang], "string", `${where}.${lang} missing`);
    assert.ok(obj[lang].trim().length > 0, `${where}.${lang} is empty`);
  }
}

test("HERO points to an existing file", () => {
  assert.ok(fs.existsSync(path.join(__dirname, HERO)), `${HERO} not found`);
});

test("every UI string has en and fr", () => {
  for (const [key, val] of Object.entries(UI)) {
    if (key === "specs") {
      for (const [k, v] of Object.entries(val)) assertBilingual(v, `UI.specs.${k}`);
    } else {
      assertBilingual(val, `UI.${key}`);
    }
  }
});

test("set ids are unique and each set is complete", () => {
  const ids = SETS.map(s => s.id);
  assert.equal(new Set(ids).size, ids.length, "duplicate set id");
  for (const s of SETS) {
    assert.match(s.id, /^[a-z0-9-]+$/, `bad set id "${s.id}"`);
    assertBilingual(s.name, `${s.id}.name`);
    assertBilingual(s.note, `${s.id}.note`);
    assert.ok(s.photos.length > 0, `${s.id} has no photos`);
  }
});

test("every photo entry is valid", () => {
  for (const p of allPhotos) {
    const where = `${p.set}/${p.src}`;
    assert.ok(fs.existsSync(path.join(PHOTOS_DIR, p.src)), `${where}: file not in photos/`);
    assertBilingual(p.title, `${where}.title`);
    assert.equal(typeof p.exif, "string", `${where}: exif missing`);
    assert.ok(["w2", "w3", "w4", "w6"].includes(p.size), `${where}: bad size "${p.size}"`);
    assert.ok(["wide", "mid", "tall"].includes(p.shape), `${where}: bad shape "${p.shape}"`);
    assert.ok(Number.isFinite(p.ratio) && p.ratio > 0, `${where}: bad ratio ${p.ratio}`);
  }
});

test("no photo is listed twice", () => {
  const srcs = allPhotos.map(p => p.src);
  const dupes = srcs.filter((s, i) => srcs.indexOf(s) !== i);
  assert.equal(dupes.length, 0, `duplicates: ${dupes.join(", ")}`);
});

test("every jpg in photos/ is used somewhere", () => {
  const used = new Set([...allPhotos.map(p => p.src), path.basename(HERO)]);
  const unused = fs.readdirSync(PHOTOS_DIR).filter(f => /\.jpe?g$/i.test(f) && !used.has(f));
  assert.equal(unused.length, 0, `photos on disk but not in content.js: ${unused.join(", ")}`);
});

test("hidden details (spots) are valid", () => {
  for (const p of allPhotos) {
    for (const [i, sp] of (p.spots || []).entries()) {
      const where = `${p.set}/${p.src} spot ${i + 1}`;
      assert.ok(sp.x >= 0 && sp.x <= 100, `${where}: x must be 0-100`);
      assert.ok(sp.y >= 0 && sp.y <= 100, `${where}: y must be 0-100`);
      assert.ok(sp.zoom >= 2 && sp.zoom <= 5, `${where}: zoom must be 2-5`);
      assertBilingual(sp.text, `${where}.text`);
    }
  }
});

test("new zoom UI strings are bilingual", () => {
  for (const k of ["reset", "hintMouse", "hintTouch", "found", "nextDetail", "allFound"]) {
    assertBilingual(UI[k], `UI.${k}`);
  }
});
