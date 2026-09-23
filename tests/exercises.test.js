import { test } from "node:test";
import assert from "node:assert/strict";
import {
  CATEGORY_META,
  EQUIPMENT_LABEL,
  EXERCISES,
  MUSCLE_GLOSSARY,
} from "../src/data/exercises.js";

// Target tags that are plain English and intentionally have no glossary entry.
const PLAIN_TARGETS = new Set([
  "Core",
  "Grip",
  "Shoulders",
  "Side of torso",
  "Upper back",
]);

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
];

const findDuplicates = (values) =>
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
    for (const key of ["steps", "tips", "target", "equipment"]) {
      assert.ok(e[key]?.length > 0, `${e.id}: empty ${key}`);
    }
  }
});

test("categories and equipment are known", () => {
  for (const e of EXERCISES) {
    assert.ok(CATEGORY_META[e.category], `${e.id}: unknown category`);
    for (const q of e.equipment) {
      assert.ok(EQUIPMENT_LABEL[q], `${e.id}: unknown equipment ${q}`);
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

test("every target tag is defined or plain English", () => {
  const used = new Set(EXERCISES.flatMap((e) => e.target));
  const undefinedTags = [...used].filter(
    (t) => !MUSCLE_GLOSSARY[t] && !PLAIN_TARGETS.has(t),
  );
  assert.deepEqual(undefinedTags, []);
  const unusedGlossary = Object.keys(MUSCLE_GLOSSARY).filter(
    (t) => !used.has(t),
  );
  assert.deepEqual(unusedGlossary, []);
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
