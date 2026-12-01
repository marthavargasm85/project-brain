// Summarize a `claude -p --output-format stream-json --verbose` log.
// Usage: node summarize-run.js <log.jsonl> [calls.json]
// Writes a Markdown summary to stdout. If calls.json is given, also writes a machine-readable sidecar
// used by check-results.js. Local absolute paths are redacted so evidence is safe to share.
const fs = require("fs");
const OUTCOMES = /\b(QUALITY_PASSED|REWORK_REQUIRED|AWAITING_HUMAN_VALIDATION|REVIEW_BLOCKED)\b/;

function redact(t) {
  return String(t || "")
    .replace(/[A-Za-z]:[\\/](?:[^\\/\s"'`|]+[\\/])*?workspace[\\/]/g, "<ws>/")
    .replace(/\/(?:tmp|c)\/(?:[^\/\s"'`|]+\/)*?workspace\//g, "<ws>/")
    .replace(/[A-Za-z]:[\\/]Users[\\/][^\\/\s"'`|]+/gi, "<home>")
    .replace(/\/c\/Users\/[^\/\s"'`|]+/gi, "<home>");
}
function reviewerOutcome(text) {
  const m = text.match(/Reviewer outcome[^\n]*?\b(QUALITY_PASSED|REWORK_REQUIRED|AWAITING_HUMAN_VALIDATION|REVIEW_BLOCKED)\b/i)
    || text.match(/Review outcome[\s\S]{0,80}?\b(QUALITY_PASSED|REWORK_REQUIRED|AWAITING_HUMAN_VALIDATION|REVIEW_BLOCKED)\b/i)
    || text.match(OUTCOMES);
  return m ? m[1] : "UNPARSED";
}

const lines = fs.readFileSync(process.argv[2], "utf8").split("\n").filter(Boolean);
const calls = [];
let final = "", meta = {};
for (const line of lines) {
  let ev; try { ev = JSON.parse(line); } catch { continue; }
  if (ev.type === "system" && ev.subtype === "init") meta = { model: ev.model, version: ev.claude_code_version, agents: ev.agents, skills: ev.skills };
  if (ev.type === "result") { final = ev.result || ""; meta.cost = ev.total_cost_usd; meta.turns = ev.num_turns; meta.is_error = ev.is_error; }
  const content = ev.message && Array.isArray(ev.message.content) ? ev.message.content : [];
  for (const c of content) {
    if (c.type === "tool_use" && !ev.parent_tool_use_id) {
      const i = c.input || {};
      calls.push({ id: c.id, name: c.name, detail: redact(i.subagent_type || i.skill || i.file_path || i.pattern || "") });
    }
    if (c.type === "tool_result" && !ev.parent_tool_use_id) {
      const call = calls.find(k => k.id === c.tool_use_id);
      if (call && (call.name === "Agent" || call.name === "Task")) {
        call.result = redact(Array.isArray(c.content) ? c.content.map(x => x.text || "").join("\n") : String(c.content || ""));
        if (call.detail === "risk-quality-reviewer") call.reviewerOutcome = reviewerOutcome(call.result);
      }
    }
  }
}
final = redact(final);
const reviews = calls.filter(c => c.detail === "risk-quality-reviewer").map(c => c.reviewerOutcome || "NO_RESULT");

const out = [];
out.push(`# Run summary\n\n- Model: ${meta.model}\n- Claude Code: ${meta.version}\n- Turns: ${meta.turns}  Cumulative session cost (USD): ${meta.cost}  Error: ${meta.is_error}`);
out.push(`- Custom agents available: ${(meta.agents || []).filter(a => /curator|reviewer/.test(a)).join(", ")}\n- Project skills available: ${(meta.skills || []).filter(s => /feature-analysis|knowledge-governance/.test(s)).join(", ")}`);
out.push(`- Reviewer invocations: ${reviews.length}${reviews.length ? ` → ${reviews.join(" → ")}` : ""}`);
out.push(`\n## Orchestrator tool calls\n` + (calls.map(c => `- ${c.name}${c.detail ? `: ${c.detail}` : ""}${c.reviewerOutcome ? ` [${c.reviewerOutcome}]` : ""}`).join("\n") || "(none)"));
calls.filter(c => c.result).forEach((c, n) => out.push(`\n## Subagent result ${n + 1} — ${c.detail}\n\n${c.result}`));
out.push(`\n## Final answer\n\n${final}`);
console.log(out.join("\n"));

if (process.argv[3]) fs.writeFileSync(process.argv[3], JSON.stringify({ meta, calls, reviews, final }, null, 1));
