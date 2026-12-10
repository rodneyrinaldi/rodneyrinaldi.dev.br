import assert from "node:assert/strict";
import { test } from "node:test";
import { ESTIMATE_DEFAULTS, clampInput, estimate } from "../src/lib/estimate";

test("defaults: 3 people, 15 min, 20 times a week, 60% automated", () => {
  const r = estimate(ESTIMATE_DEFAULTS);
  assert.equal(Math.round(r.hoursPerMonth), 39);
  assert.equal(Math.round(r.costPerMonth), 2340);
  assert.equal(Math.round(r.hoursPerYear), 468);
});

test("everything grows in proportion", () => {
  const a = estimate(ESTIMATE_DEFAULTS);
  const b = estimate({ ...ESTIMATE_DEFAULTS, people: 6 });
  assert.ok(Math.abs(b.hoursPerMonth - 2 * a.hoursPerMonth) < 1e-9);
});

test("values outside the limits are clamped", () => {
  assert.equal(clampInput("people", 0), 1);
  assert.equal(clampInput("share", 300), 100);
  assert.equal(clampInput("minutes", Number.NaN), 1);
  assert.equal(estimate({ ...ESTIMATE_DEFAULTS, hourlyCost: -10 }).costPerMonth, 0);
});
