import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CATEGORY_META,
  EXERCISES,
  MUSCLE_GLOSSARY,
  type Exercise,
} from "../src/data/exercises.ts";

const REQUIRED_TEXT = [
  "id",
  "name",
  "video",
  "summary",
  "guidance",
  "frequency",
  "breathing",
  "feelsLike",
  "progression",
  "regression",
  "safety",
] satisfies (keyof Exercise)[];

const findDuplicates = <T>(values: T[]) =>
  values.filter((v, i) => values.indexOf(v) !== i);

test("ids and videos are unique", () => {
  assert.deepEqual(findDuplicates(EXERCISES.map((e) => e.id)), []);
  assert.deepEqual(findDuplicates(EXERCISES.map((e) => e.video)), []);
});

test("every exercise has all required fields", () => {
  for (const e of EXERCISES) {
    for (const key of REQUIRED_TEXT) {
      assert.ok(
        typeof e[key] === "string" && e[key].trim(),
        `${e.id}: missing ${key}`,
      );
    }
    for (const key of [
      "steps",
      "tips",
      "target",
      "equipment",
    ] satisfies (keyof Exercise)[]) {
      assert.ok(e[key].length > 0, `${e.id}: empty ${key}`);
    }
  }
});

test("every category has at least one exercise", () => {
  for (const cat of Object.keys(CATEGORY_META)) {
    assert.ok(
      EXERCISES.some((e) => e.category === cat),
      `no exercises in ${cat}`,
    );
  }
});

// Unknown categories, equipment and target tags are type errors; only unused
// glossary entries need a runtime check.
test("every glossary entry is used", () => {
  const used = new Set<string>(EXERCISES.flatMap((e) => e.target));
  const unused = Object.keys(MUSCLE_GLOSSARY).filter((t) => !used.has(t));
  assert.deepEqual(unused, []);
});

test("steps and tips are unique within an exercise", () => {
  // They are used as React keys.
  for (const e of EXERCISES) {
    assert.deepEqual(findDuplicates(e.steps), [], `${e.id}: duplicate step`);
    assert.deepEqual(findDuplicates(e.tips), [], `${e.id}: duplicate tip`);
    for (const tip of e.tips) {
      assert.ok(
        tip !== e.progression && tip !== e.regression,
        `${e.id}: tip repeats progression/regression`,
      );
    }
  }
});

test("ranges use an en dash, not a minus sign", () => {
  const text = JSON.stringify(EXERCISES);
  assert.ok(!text.includes("\u2212"), "found U+2212 minus sign");
});
