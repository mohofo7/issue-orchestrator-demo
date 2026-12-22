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
