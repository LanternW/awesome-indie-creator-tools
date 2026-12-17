import { readFileSync, writeFileSync } from "node:fs";
import { renderTables } from "./lib.mjs";
const data = JSON.parse(readFileSync(new URL("../data/tools.json", import.meta.url), "utf8"));
const tables = renderTables(data.tools);
if (process.argv.includes("--check")) {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  if (!readme.includes(tables.trim())) { console.error("README tables out of date; run npm run render"); process.exit(1); }
  console.log("README tables up to date");
} else {
  const path = new URL("../README.md", import.meta.url);
  let readme = readFileSync(path, "utf8");
  readme = readme.replace(/<!-- TOOLS:START -->[\s\S]*<!-- TOOLS:END -->/, `<!-- TOOLS:START -->\n${tables}<!-- TOOLS:END -->`);
  writeFileSync(path, readme);
  console.log(`Rendered ${data.tools.length} tools into README.md`);
}
