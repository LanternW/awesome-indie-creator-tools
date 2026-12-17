import { readFileSync } from "node:fs";
import { validateTools } from "./lib.mjs";
const data = JSON.parse(readFileSync(new URL("../data/tools.json", import.meta.url), "utf8"));
const errors = validateTools(data);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
const cats = new Set(data.tools.map(t => t.category));
console.log(`OK: ${data.tools.length} tools, ${cats.size} categories`);
