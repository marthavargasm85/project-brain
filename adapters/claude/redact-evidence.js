// Redact local absolute paths (and any configured names) from saved evidence so it can be shared publicly.
// Usage: node redact-evidence.js <dir>
const fs = require("fs"), path = require("path");
const RULES = [
  [/[A-Za-z]:[\\/](?:[^\\/\s"'`|]+[\\/])*?workspace[\\/]/g, "<ws>/"],
  [/\/(?:tmp|c)\/(?:[^\/\s"'`|]+\/)*?workspace\//g, "<ws>/"],
  [/[A-Za-z]:[\\/]Users[\\/][^\\/\s"'`|]+/gi, "<home>"],
  [/\/c\/Users\/[^\/\s"'`|]+/gi, "<home>"],
  [/\bCox\b/g, "[client name removed]"],
];
function walk(d, a = []) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); fs.statSync(p).isDirectory() ? walk(p, a) : a.push(p); } return a; }
let n = 0;
for (const f of walk(process.argv[2]).filter(f => /\.(md|json|txt|diff)$/.test(f))) {
  const t = fs.readFileSync(f, "utf8"); let r = t;
  for (const [re, rep] of RULES) r = r.replace(re, rep);
  if (r !== t) { fs.writeFileSync(f, r); n++; }
}
console.log(`redacted ${n} file(s)`);
