export const CATEGORIES = ["game-dev", "video-captions", "writing", "distribution", "data-analytics", "agent-skills"];
export const PRICING = ["open-source", "free", "freemium", "paid", "revenue-share", "unknown"];
export const CATEGORY_TITLES = {"game-dev":"Make games","video-captions":"Video & captions","writing":"Write novels","distribution":"Publish & distribute","data-analytics":"Data & ledgers","agent-skills":"Agent skills"};
export function validateTools(data) {
  const errors = [];
  if (!data || typeof data !== "object") return ["root must be an object"];
  if (!Array.isArray(data.tools)) return ["tools must be an array"];
  if (data.tools.length < 30) errors.push(`need at least 30 tools, got ${data.tools.length}`);
  const names = new Set(), urls = new Set(), seenCats = new Set();
  data.tools.forEach((t, i) => {
    const at = `tools[${i}] ${t?.name ?? "?"}`;
    for (const f of ["name","url","category","pricing","platforms","problem","audience","source","lastVerified"])
      if (t?.[f] === undefined || t[f] === "") errors.push(`${at}: missing ${f}`);
    if (!CATEGORIES.includes(t.category)) errors.push(`${at}: bad category ${t.category}`); else seenCats.add(t.category);
    if (!PRICING.includes(t.pricing)) errors.push(`${at}: bad pricing ${t.pricing}`);
    for (const f of ["url","source"]) { try { const u = new URL(t[f]); if (!/^https?:$/.test(u.protocol)) errors.push(`${at}: ${f} must be http(s)`); } catch { errors.push(`${at}: ${f} is not a valid URL`); } }
    if (!Array.isArray(t.platforms) || !t.platforms.length) errors.push(`${at}: platforms must be a non-empty array`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(t.lastVerified ?? "")) errors.push(`${at}: lastVerified must be YYYY-MM-DD`);
    const n = String(t.name).toLowerCase(); if (names.has(n)) errors.push(`${at}: duplicate name`); names.add(n);
    if (urls.has(t.url)) errors.push(`${at}: duplicate url`); urls.add(t.url);
  });
  if (seenCats.size < 6) errors.push(`need at least 6 categories, got ${seenCats.size}`);
  return errors;
}
export function searchTools(tools, { keyword = "", category = "", pricing = "" } = {}) {
  const kw = keyword.toLowerCase();
  return tools.filter(t =>
    (!category || t.category === category) &&
    (!pricing || t.pricing === pricing) &&
    (!kw || [t.name, t.problem, t.audience, t.category, ...t.platforms].join(" ").toLowerCase().includes(kw)));
}
export function renderTables(tools) {
  let out = "";
  for (const cat of CATEGORIES) {
    const rows = tools.filter(t => t.category === cat);
    if (!rows.length) continue;
    out += `\n### ${CATEGORY_TITLES[cat]}\n\n| Tool | Pricing | Platforms | Solves | Best for | Verified |\n|---|---|---|---|---|---|\n`;
    for (const t of rows) out += `| [${t.name}](${t.url}) | ${t.pricing} | ${t.platforms.join(", ")} | ${t.problem} | ${t.audience} | ${t.lastVerified} |\n`;
  }
  return out.trim() + "\n";
}
