import { test } from "node:test";
import assert from "node:assert/strict";
import { readingTime } from "../src/index.js";

test("readingTime rounds up at 200 words per minute", () => {
  assert.equal(readingTime("word ".repeat(450)), 3);
});

test("readingTime returns 0 for empty text", () => {
  assert.equal(readingTime(""), 0);
});

test("readingTime handles the 200 word boundary", () => {
  assert.equal(readingTime("word ".repeat(200)), 1);
  assert.equal(readingTime("word ".repeat(201)), 2);
});

test("readingTime accepts a custom words per minute", () => {
  assert.equal(readingTime("word ".repeat(450), 100), 5);
  assert.equal(readingTime("word ".repeat(450), 300), 2);
});

test("readingTime rejects an invalid words per minute", () => {
  for (const bad of [0, -100, NaN, Infinity, null, "200"]) {
    assert.throws(() => readingTime("a b", bad), RangeError);
  }
  assert.throws(() => readingTime("", 0), RangeError);
});

test("readingTime uses the default when words per minute is undefined", () => {
  assert.equal(readingTime("a b", undefined), 1);
});
