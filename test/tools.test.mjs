import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { validateTools, searchTools, renderTables } from "../tools/lib.mjs";
const data = JSON.parse(readFileSync(new URL("../data/tools.json", import.meta.url), "utf8"));
test("directory data is valid: 30+ tools, 6 categories", () => {
  assert.deepEqual(validateTools(data), []);
  assert.ok(data.tools.length >= 30);
  assert.equal(new Set(data.tools.map(t => t.category)).size, 6);
});
test("validator catches duplicates, bad category and bad pricing", () => {
  const bad = structuredClone(data);
  bad.tools[1] = { ...bad.tools[0], category: "nope", pricing: "cheap" };
  const errors = validateTools(bad).join("\n");
  assert.match(errors, /duplicate/); assert.match(errors, /bad category/); assert.match(errors, /bad pricing/);
});
test("search filters by keyword, category and pricing", () => {
  assert.ok(searchTools(data.tools, { keyword: "subtitle" }).length >= 3);
  assert.ok(searchTools(data.tools, { category: "writing" }).every(t => t.category === "writing"));
  assert.ok(searchTools(data.tools, { pricing: "revenue-share" }).every(t => t.pricing === "revenue-share"));
  assert.equal(searchTools(data.tools, { keyword: "zzz-no-match" }).length, 0);
});
test("README tables match rendered data", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  assert.ok(readme.includes(renderTables(data.tools).trim()));
});
