import assert from "node:assert/strict";
import { test } from "node:test";
import { TAG_LABEL, challenges, notes, profiles, projects } from "../src/lib/content";
import { products } from "../src/lib/products";
import { t } from "../src/lib/texts";

/** Every string reachable from a value. */
function strings(value: unknown, out: string[] = []): string[] {
  if (typeof value === "string") out.push(value);
  else if (Array.isArray(value)) value.forEach((v) => strings(v, out));
  else if (value && typeof value === "object") Object.values(value).forEach((v) => strings(v, out));
  return out;
}

const all = strings([t, challenges, notes, profiles, projects, products, TAG_LABEL]);

test("every visitor text has the three languages", () => {
  for (const [key, value] of Object.entries(t)) {
    assert.equal(value.length, 3, key);
    for (const v of value) assert.ok(typeof v === "string" ? v.length > 0 : Array.isArray(v) && v.length > 0, key);
  }
  for (const c of challenges) assert.equal(c.text.length, 3, c.id);
  for (const n of notes) assert.equal(n.text.length, 3, n.id);
  for (const p of products) {
    assert.equal(p.text.length, 3, p.id);
    for (const k of ["steps", "audience", "data", "faq", "problem"] as const)
      assert.ok(
        p.text.every((x) => x[k].length === p.text[0][k].length),
        `${p.id} ${k}`,
      );
  }
});

test("lists have the same length in every language", () => {
  for (const [key, value] of Object.entries(t)) {
    if (!Array.isArray(value[0])) continue;
    assert.ok(
      value.every((v) => (v as readonly unknown[]).length === (value[0] as readonly unknown[]).length),
      key,
    );
  }
});

test("no em dash or en dash", () => {
  for (const s of all) assert.ok(!/[–—]/.test(s), s);
});

test("no emoji", () => {
  for (const s of all) assert.ok(!/\p{Extended_Pictographic}/u.test(s), s);
});

test("ids and addresses are unique", () => {
  assert.equal(new Set(challenges.map((c) => c.id)).size, challenges.length);
  assert.equal(new Set(notes.map((n) => n.id)).size, notes.length);
});

test("related notes and challenges exist", () => {
  for (const c of challenges)
    for (const n of c.notes ?? [])
      assert.ok(
        notes.some((x) => x.id === n),
        `${c.id} → ${n}`,
      );
  for (const n of notes)
    if (n.challenge)
      assert.ok(
        challenges.some((c) => c.id === n.challenge),
        n.id,
      );
});
