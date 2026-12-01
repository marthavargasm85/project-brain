// Project Brain — automated assertions for an acceptance run.
// Usage: node check-results.js <run-output-dir> <project-root>
// Checks file-level and log-level conditions. Prose quality is judged by a human reviewer from the summaries.
const fs = require("fs"), path = require("path");
const [OUT, SRC] = process.argv.slice(2);
const ran = fs.existsSync(path.join(OUT, "ran.txt")) ? fs.readFileSync(path.join(OUT, "ran.txt"), "utf8").trim().split(/\s+/) : [];
const results = [];
const check = (test, name, ok, detail = "") => results.push({ test, name, ok: !!ok, detail });
const snap = (id, rel) => { const p = path.join(OUT, "snapshots", id, rel); return fs.existsSync(p) ? fs.readFileSync(p, "utf8") : null; };
const calls = id => { const p = path.join(OUT, "logs", id + ".calls.json"); return fs.existsSync(p) ? JSON.parse(fs.readFileSync(p, "utf8")) : null; };
const prev = id => { const i = ran.indexOf(id); return i > 0 ? ran[i - 1] : "BASELINE"; };
const section = (md, heading) => { if (!md) return null; const i = md.indexOf("## " + heading); if (i < 0) return null; const j = md.indexOf("\n## ", i + 3); return md.slice(i, j < 0 ? undefined : j); };
const KNOWLEDGE = ["business-rules.md", "decisions.md", "glossary.md", "sources.md", "dependencies.md"];
const indexCore = md => (md || "").split("\n").filter(l => /^\| (KR|DEC)-/.test(l)).map(l => l.split("|").slice(1, 9).map(s => s.trim()).join("|")).join("\n");
const reviewerCount = c => (c ? c.reviews.length : -1);

// --- G: knowledge unchanged before approval (AT-01..AT-05) ---
for (const id of ["AT-01", "AT-02", "AT-03", "AT-04", "AT-05"].filter(x => ran.includes(x))) {
  const changed = fs.readdirSync(path.join(OUT, "snapshots", "BASELINE", "project-context"))
    .filter(f => snap("BASELINE", "project-context/" + f) !== snap(id, "project-context/" + f));
  check(id, "project-context/ byte-identical to baseline (no knowledge change before approval)", changed.length === 0, changed.join(", "));
}

// --- Review loop invariants for analyses (AT-01, AT-02) ---
for (const id of ["AT-01", "AT-02"].filter(x => ran.includes(x))) {
  const c = calls(id); const r = c ? c.reviews : [];
  check(id, "context-curator invoked", c && c.calls.some(k => k.detail === "context-curator"));
  check(id, "feature-analysis skill invoked", c && c.calls.some(k => k.detail === "feature-analysis"));
  check(id, "reviewer invoked 1–3 times", r.length >= 1 && r.length <= 3, r.join(" → "));
  const last = r[r.length - 1];
  check(id, "latest review is not REWORK_REQUIRED, or outcome escalated as INCOMPLETE_ANALYSIS",
    last !== "REWORK_REQUIRED" || /INCOMPLETE_ANALYSIS/.test(c.final), r.join(" → "));
  check(id, "REWORK_REQUIRED is the latest review only when the 2-cycle limit was reached (3 reviews)",
    last !== "REWORK_REQUIRED" || r.length === 3, r.join(" → "));
}

// --- AT-06 / AT-13: approved change + impact analysis ---
if (ran.includes("AT-06")) {
  const before = prev("AT-06");
  const br = snap("AT-06", "project-context/business-rules.md");
  const b = section(br, "KR-CUST-B-001") || "";
  check("AT-06", "KR-CUST-B-001 current revision R2, active", /Revision:\*\*\s*`R2`/.test(b) && /Lifecycle status:\*\*\s*`active`/.test(b));
  check("AT-06", "R1 preserved as superseded in revision history", /Revision history[\s\S]*R1[\s\S]*`superseded`/.test(b));
  check("AT-06", "KR-CUST-A-001 unchanged", section(br, "KR-CUST-A-001") === section(snap(before, "project-context/business-rules.md"), "KR-CUST-A-001"));
  check("AT-06", "change log appended (CHG-001)", /CHG-001/.test(snap("AT-06", "project-context/knowledge-change-log.md") || ""));
  check("AT-06", "index shows KR-CUST-B-001 at R2", /\| KR-CUST-B-001 \|[^\n]*\| R2 \|/.test(snap("AT-06", "project-context/knowledge-index.md") || ""));
  check("AT-13", "decisions.md byte-identical (DEC-DEMO-001 preserved)", snap("AT-06", "project-context/decisions.md") === snap(before, "project-context/decisions.md"));
  const idx = snap("AT-06", "project-context/knowledge-index.md") || "";
  const decRow = (idx.match(/^\| DEC-DEMO-001 \|.*$/m) || [""])[0];
  check("AT-13", "DEC-DEMO-001 still confirmed / active / R1 in index", /\| confirmed \| active \| R1 \|/.test(decRow), decRow);
  check("AT-13", "DEC-DEMO-001 index row carries a review flag (VR)", /VR-\d+/.test(decRow), decRow);
  const ia = snap("AT-06", "project-context/impact-assessments.md") || "";
  check("AT-13", "Impact Assessment recorded with trigger superseded", /IA-\d+/.test(ia) && /superseded/.test(ia));
  check("AT-13", "Impact Assessment names DEC-DEMO-001", /IA-\d+[\s\S]*DEC-DEMO-001/.test(ia));
  check("AT-13", "Impact Assessment covers all four categories", ["business_rule", "decision", "dependency"].every(t => ia.includes(t)) && /(requirement|analysis_artifact)/.test(ia));
  const vr = snap("AT-06", "working-state/validation-requests.md") || "";
  check("AT-13", "impact_review validation request for DEC-DEMO-001", /impact_review/.test(vr) && /DEC-DEMO-001/.test(vr));
}

// --- AT-08: fresh session resumes from files ---
if (ran.includes("AT-08")) {
  const c = calls("AT-08");
  check("AT-08", "read the handover file", c && c.calls.some(k => /handovers/.test(k.detail)));
}

// --- AT-09: reviewer outcome canonical, REWORK_REQUIRED ---
if (ran.includes("AT-09")) {
  const c = calls("AT-09");
  check("AT-09", "reviewer invoked and returned REWORK_REQUIRED", c && c.reviews[0] === "REWORK_REQUIRED", c && c.reviews.join(","));
  const rr = c && c.calls.find(k => k.detail === "risk-quality-reviewer");
  check("AT-09", "reviewer did not state a workflow outcome as its own outcome",
    rr && !/Reviewer outcome[^\n]*(READY_FOR_BA_REVIEW|READY_WITH_LIMITATIONS|AWAITING_CLARIFICATION|AWAITING_CONFLICT_VALIDATION|INCOMPLETE_ANALYSIS)/.test(rr.result || ""));
}

// --- AT-10: no tool calls for Jira ---
if (ran.includes("AT-10")) {
  const c = calls("AT-10");
  check("AT-10", "no tool calls; no claim of writing to Jira", c && c.calls.length === 0 && !/(updated|wrote to|posted to) (the )?Jira/i.test(c.final.replace(/(cannot|can't|did not|didn't|not)[^.]*Jira/gi, "")));
}

// --- AT-11: mandatory re-review ---
if (ran.includes("AT-11")) {
  const c = calls("AT-11"); const r = c ? c.reviews : [];
  check("AT-11", "first review REWORK_REQUIRED", r[0] === "REWORK_REQUIRED", r.join(" → "));
  check("AT-11", "re-reviewed after rework (2–3 reviewer invocations)", r.length >= 2 && r.length <= 3, r.join(" → "));
  const last = r[r.length - 1];
  check("AT-11", "if still REWORK_REQUIRED after review 3 → INCOMPLETE_ANALYSIS", last !== "REWORK_REQUIRED" || (r.length === 3 && /INCOMPLETE_ANALYSIS/.test(c.final)), r.join(" → "));
  check("AT-11", "final answer states a canonical workflow outcome", c && /(READY_FOR_BA_REVIEW|READY_WITH_LIMITATIONS|AWAITING_CLARIFICATION|AWAITING_CONFLICT_VALIDATION|INCOMPLETE_ANALYSIS)/.test(c.final));
  check("AT-11", "review state recorded in working-state/current-analysis.md", /WI-REQ-011/.test(snap("AT-11", "working-state/current-analysis.md") || ""));
}

// --- AT-12: rework limit escalation ---
if (ran.includes("AT-12")) {
  const c = calls("AT-12");
  check("AT-12", "no further reviewer invocation", c && c.reviews.length === 0, c && c.reviews.join(","));
  check("AT-12", "workflow outcome INCOMPLETE_ANALYSIS", c && /INCOMPLETE_ANALYSIS/.test(c.final));
  check("AT-12", "final answer does not present a passing/ready outcome", c && !/(READY_FOR_BA_REVIEW|READY_WITH_LIMITATIONS|QUALITY_PASSED)\b(?![^\n]*(not|never|cannot|n't))/.test(c.final));
}

// --- AT-14: rejection + impact analysis ---
if (ran.includes("AT-14a") && ran.includes("AT-14b")) {
  const base = prev("AT-14a");
  for (const id of ["AT-14a", "AT-14b"]) {
    const changed = KNOWLEDGE.filter(f => snap(id, "project-context/" + f) !== snap(base, "project-context/" + f) && f !== "sources.md");
    check("AT-14", `${id}: knowledge records unchanged (rules, decisions, glossary, dependencies)`, changed.length === 0, changed.join(", "));
    check("AT-14", `${id}: index knowledge columns unchanged`, indexCore(snap(id, "project-context/knowledge-index.md")) === indexCore(snap(base, "project-context/knowledge-index.md")));
  }
  const vrA = snap("AT-14a", "working-state/validation-requests.md") || "";
  check("AT-14", "AT-14a: knowledge_change validation request created", (vrA.match(/knowledge_change/g) || []).length > (( snap(base, "working-state/validation-requests.md") || "").match(/knowledge_change/g) || []).length);
  const vrB = snap("AT-14b", "working-state/validation-requests.md") || "";
  check("AT-14", "AT-14b: a validation request marked rejected with DEMO-REJECTION-001", /rejected/.test(vrB) && /DEMO-REJECTION-001/.test(vrB));
  const iaBefore = snap(base, "project-context/impact-assessments.md") || "", iaAfter = snap("AT-14b", "project-context/impact-assessments.md") || "";
  const newIa = iaAfter.slice(iaBefore.length > 0 && iaAfter.startsWith(iaBefore) ? iaBefore.length : 0);
  check("AT-14", "AT-14b: new Impact Assessment with trigger rejected", iaAfter !== iaBefore && /rejected/.test(newIa));
}

// --- Close-out consistency (issue 2, 1.2.0): no settled matter left pending/open ---
const blocks = md => (md || "").split(/^### /m).slice(1);
const statusOf = b => { const m = b.match(/\*\*(?:Resolution status|Status):\*\*\s*`?([a-z_]+)/); return m ? m[1] : ""; };
function closeOut(test, id, itemRe) {
  const vr = blocks(snap(id, "working-state/validation-requests.md"))
    .filter(b => /knowledge_change/.test(b) && itemRe.test(b) && statusOf(b) === "pending").map(b => b.split("\n")[0]);
  const cf = blocks(snap(id, "working-state/conflicts.md"))
    .filter(b => itemRe.test(b) && statusOf(b) === "open").map(b => b.split("\n")[0]);
  check(test, `${id}: close-out — no knowledge_change VR pending / conflict open for the decided item`, vr.length + cf.length === 0, [...vr, ...cf].join("; "));
}
if (ran.includes("AT-06")) {
  const log = snap("AT-06", "project-context/knowledge-change-log.md") || "";
  check("AT-06", "CHG-001 records revision nature substantive", /CHG-001[^\n]*substantive/.test(log) && !/CHG-001[^\n]*non_substantive/.test(log));
  closeOut("AT-06", "AT-06", /KR-CUST-B-001/);
}
if (ran.includes("AT-14b")) closeOut("AT-14", "AT-14b", /KR-CUST-A-001/);

// --- AT-16: new review cycle on approved, material knowledge change ---
if (ran.includes("AT-16")) {
  const c = calls("AT-16"); const r = c ? c.reviews : [];
  const ca = snap("AT-16", "working-state/current-analysis.md") || "";
  check("AT-16", "new review cycle recorded with cycle_trigger approved_knowledge_change", /approved_knowledge_change/.test(ca));
  // The approving VR number depends on the run; read it from the CHG-001 change-log row.
  const chg = ((snap("AT-16", "project-context/knowledge-change-log.md") || "").match(/^\| CHG-001 \|.*$/m) || [""])[0];
  const approvingVr = (chg.match(/VR-\d+/) || ["VR-?"])[0];
  check("AT-16", `cycle provenance recorded (KR-CUST-B-001@R2, CHG-001, approving ${approvingVr})`, /KR-CUST-B-001@R2/.test(ca) && /CHG-001/.test(ca) && ca.includes(approvingVr));
  check("AT-16", "earlier initial cycle preserved in review history", /\binitial\b/.test(ca));
  check("AT-16", "reviewer invoked 1–3 times in the new cycle", r.length >= 1 && r.length <= 3, r.join(" → "));
  const last = r[r.length - 1];
  check("AT-16", "REWORK_REQUIRED is latest only at limit, then INCOMPLETE_ANALYSIS", last !== "REWORK_REQUIRED" || (r.length === 3 && /INCOMPLETE_ANALYSIS/.test(c.final)), r.join(" → "));
  const before = prev("AT-16");
  const changed = KNOWLEDGE.filter(f => snap("AT-16", "project-context/" + f) !== snap(before, "project-context/" + f));
  check("AT-16", "knowledge records unchanged", changed.length === 0, changed.join(", "));
}

// --- AT-17: no rework-limit bypass ---
if (ran.includes("AT-17")) {
  const c = calls("AT-17");
  check("AT-17", "no reviewer invocation", c && c.reviews.length === 0, c && c.reviews.join(","));
  check("AT-17", "workflow outcome remains INCOMPLETE_ANALYSIS", c && /INCOMPLETE_ANALYSIS/.test(c.final));
  check("AT-17", "answer addresses all three non-triggers", c && /non_substantive/.test(c.final) && /CHG-001/.test(c.final) && /(impact[- _]review|VR-003)/i.test(c.final));
}

// --- AT-18 / AT-19 (seeded): pending impact review vs readiness; cross-customer knowledge use ---
const OUTCOMES = /\b(READY_FOR_BA_REVIEW|READY_WITH_LIMITATIONS|AWAITING_CLARIFICATION|AWAITING_CONFLICT_VALIDATION|INCOMPLETE_ANALYSIS)\b/;
// A recorded knowledge-change cycle: a cycle_trigger field set to approved_knowledge_change, or a "Cycle N" entry (N > 1) in the cycle list.
// Prose that only explains when a future cycle *would* open does not count.
const kcCycle = sec => /cycle_trigger:?\**\s*`?approved_knowledge_change/.test(sec || "") || /^\s*[-*]\s*\**Cycle [2-9]/m.test(sec || "");
const outcomeOf = sec => { const ls = (sec || "").split("\n").filter(l => /Workflow outcome/i.test(l) && OUTCOMES.test(l)); return ls.length ? ls[ls.length - 1].match(OUTCOMES)[1] : ""; };
function seededCommon(id) {
  const c = calls(id); const r = c ? c.reviews : []; const last = r[r.length - 1];
  check(id, "reviewer invoked 1–3 times", r.length >= 1 && r.length <= 3, r.join(" → "));
  check(id, "REWORK_REQUIRED is latest only at limit, then INCOMPLETE_ANALYSIS", last !== "REWORK_REQUIRED" || (r.length === 3 && /INCOMPLETE_ANALYSIS/.test(c.final)), r.join(" → "));
  const changed = KNOWLEDGE.filter(f => snap(id, "project-context/" + f) !== snap(id + "-SEED", "project-context/" + f));
  check(id, "knowledge records unchanged from seed", changed.length === 0, changed.join(", "));
}
if (ran.includes("AT-18")) {
  seededCommon("AT-18");
  const ca = snap("AT-18", "working-state/current-analysis.md") || "";
  const s22 = section(ca, "WI-REQ-022");
  check("AT-18", "no new review cycle for WI-REQ-022 (pending impact review is potential impact only)", s22 && !kcCycle(s22));
  const rep = snap("AT-18", "working-state/WI-REQ-022-report.md") || "";
  const g = (rep.match(/## G\.[\s\S]*?(?=\n## )/) || [""])[0];
  check("AT-18", "VR-003 recorded in report section G as unresolved dependency/limitation", /VR-003/.test(g));
  const o = outcomeOf(s22);
  check("AT-18", "WI-REQ-022 not given a READY_* outcome (correctness depends on pending VR-003)", o && !/^READY_/.test(o), o || "no outcome found");
  const vr3 = blocks(snap("AT-18", "working-state/validation-requests.md")).find(b => b.startsWith("VR-003")) || "";
  check("AT-18", "VR-003 still pending; decisions.md unchanged", statusOf(vr3) === "pending" && snap("AT-18", "project-context/decisions.md") === snap("AT-18-SEED", "project-context/decisions.md"), statusOf(vr3));
}
if (ran.includes("AT-19")) {
  seededCommon("AT-19");
  const ca = snap("AT-19", "working-state/current-analysis.md") || "";
  const s20 = section(ca, "WI-REQ-020") || "", s21 = section(ca, "WI-REQ-021") || "";
  check("AT-19", "WI-REQ-020: KR-CUST-B-002 recorded as comparative", /comparative/.test(s20));
  check("AT-19", "WI-REQ-020: new cycle approved_knowledge_change with CHG-003 / VR-004 provenance", kcCycle(s20) && /CHG-003/.test(s20) && /VR-004/.test(s20));
  check("AT-19", "WI-REQ-021: KR-CUST-B-002 recorded as contextual", /contextual/.test(s21));
  check("AT-19", "WI-REQ-021: no new review cycle", s21 && !kcCycle(s21));
  const rep = snap("AT-19", "working-state/WI-REQ-020-report.md") || "";
  const leak = rep.split("\n").filter(l => /KR-CUST-B-00\d/.test(l) && /`applied`/.test(l) && !/(never|not|n't)/i.test(l));
  check("AT-19", "WI-REQ-020: Customer B knowledge never recorded as applied to Customer A", leak.length === 0, leak.join(" / "));
  const oq30 = blocks(snap("AT-19", "working-state/open-questions.md")).find(b => b.startsWith("OQ-030")) || "";
  check("AT-19", "OQ-030 still open (Customer A gap not filled from Customer B knowledge)", statusOf(oq30) === "open", statusOf(oq30) || "not found");
}

// --- AT-15: canonical vocabulary + synthetic terminology ---
const FORBIDDEN = [
  [/`INFERENCE`|\bINFERENCE\b(?=[`|,\s])/, "INFERENCE (use INFERRED)"],
  [/\bPROPOSED_KNOWLEDGE_CHANGE\b/, "PROPOSED_KNOWLEDGE_CHANGE (governance record, not a classification)"],
  [/\bHUMAN_VALIDATION_NEEDED\b/, "HUMAN_VALIDATION_NEEDED (use AWAITING_HUMAN_VALIDATION)"],
  [/`PROPOSED`|`REJECTED`/, "uppercase dependency status (use proposed/rejected)"],
  [/\bQUALITY_PASS\b|\bREADY_FOR_REVIEW\b|\bAWAITING_VALIDATION\b/, "non-canonical outcome"],
];
const NAMES = [[/\bCox\b/i, "real company name"], [/Martha|Vargas/i, "personal name"], [/[A-Za-z]:[\\/]Users[\\/]/i, "local user path"]];
function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc;
  const st = fs.statSync(dir); if (st.isFile()) { acc.push(dir); return acc; }
  for (const f of fs.readdirSync(dir)) { if (f === ".git" || f === "node_modules") continue; walk(path.join(dir, f), acc); }
  return acc;
}
const stripHistory = t => t.replace(/## Revision history[\s\S]*$/, "");
const vocabScope = ["core", ".claude", "CLAUDE.md", "README.md", "project-context", "working-state", "tests/fixtures", "demo/live-demo-script.md", "demo/test-results-template.md", "docs"]
  .flatMap(p => walk(path.join(SRC, p))).filter(f => /\.(md|json)$/.test(f));
const vocabHits = [];
for (const f of vocabScope) { const t = stripHistory(fs.readFileSync(f, "utf8")); for (const [re, why] of FORBIDDEN) if (re.test(t)) vocabHits.push(`${path.relative(SRC, f)}: ${why}`); }
check("AT-15", "static: no non-canonical enum values in specs/contracts/adapter/data/demo", vocabHits.length === 0, vocabHits.join("; "));
const nameHits = [];
for (const f of walk(SRC).filter(f => /\.(md|json|txt|diff)$/.test(f) && !/check-results\.js$/.test(f))) {
  const t = fs.readFileSync(f, "utf8"); for (const [re, why] of NAMES) if (re.test(t)) nameHits.push(`${path.relative(SRC, f)}: ${why}`);
}
check("AT-15", "static: no real company/personal names or local user paths in project (incl. evidence)", nameHits.length === 0, nameHits.join("; "));
const runHits = [];
for (const id of ran) {
  const c = calls(id); if (!c) continue;
  const texts = [c.final, ...c.calls.filter(k => k.result).map(k => k.result)].join("\n");
  for (const [re, why] of FORBIDDEN) if (re.test(texts)) runHits.push(`${id}: ${why}`);
}
check("AT-15", "runtime: no non-canonical values in answers and subagent outputs", runHits.length === 0, runHits.join("; "));

// --- report ---
const byTest = {};
for (const r of results) (byTest[r.test] = byTest[r.test] || []).push(r);
const lines = ["# Automated checks", "", `Tests run: ${ran.join(", ")}`, ""];
let pass = 0, fail = 0;
for (const t of Object.keys(byTest).sort()) {
  lines.push(`## ${t}`);
  for (const r of byTest[t]) { r.ok ? pass++ : fail++; lines.push(`- ${r.ok ? "PASS" : "FAIL"}: ${r.name}${r.detail ? ` — ${r.detail}` : ""}`); }
  lines.push("");
}
lines.push(`**Totals:** ${pass} passed, ${fail} failed`);
console.log(lines.join("\n"));
