import { test } from "node:test";
import assert from "node:assert/strict";
import { slugify } from "../src/slugify.js";

test("slugify lowercases and joins words with dashes", () => {
  assert.equal(slugify("Hello, World!"), "hello-world");
  assert.equal(slugify("  Many   spaces  "), "many-spaces");
});

test("slugify turns accented letters into plain ones", () => {
  assert.equal(slugify("Café crème"), "cafe-creme");
  assert.equal(slugify("Über Jalapeño"), "uber-jalapeno");
});
