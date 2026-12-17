import { readFileSync } from "node:fs";
import { searchTools, CATEGORIES, PRICING } from "./lib.mjs";
const args = process.argv.slice(2);
const opt = {};
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--category") opt.category = args[++i];
  else if (args[i] === "--pricing") opt.pricing = args[++i];
  else if (args[i] === "--help") { console.log("Usage: node tools/search.mjs [keyword] [--category <cat>] [--pricing <model>]\nCategories: " + CATEGORIES.join(", ") + "\nPricing: " + PRICING.join(", ")); process.exit(0); }
  else opt.keyword = (opt.keyword ? opt.keyword + " " : "") + args[i];
}
const data = JSON.parse(readFileSync(new URL("../data/tools.json", import.meta.url), "utf8"));
const hits = searchTools(data.tools, opt);
for (const t of hits) console.log(`${t.name} [${t.category}/${t.pricing}] ${t.url} — ${t.problem}`);
console.log(`${hits.length} tool(s) found`);
