#!/usr/bin/env bash
# Project Brain — headless acceptance runner (Claude Code adapter).
#
# Copies the workspace into <output-dir>/workspace (baseline knowledge is never mutated) and runs
# tests/acceptance-tests.md as real `claude -p` sessions, in this plan (SESSION:TEST):
#   S1: AT-01 AT-02 AT-03 AT-04 AT-05 AT-06 AT-07 AT-10   one continued session (--resume)
#   S2: AT-08                                              fresh: resume from handover only
#   S3: AT-09                                              fresh: reviewer vs seeded defective draft
#   S4: AT-11                                              fresh: mandatory re-review loop
#   S5: AT-12                                              fresh: rework-limit escalation
#   S7: AT-16 (runs before AT-08)                          fresh: new review cycle after approved material change
#   S8: AT-17                                              fresh: no rework-limit bypass
#   S6: AT-14a AT-14b                                      fresh: proposal then rejection (impact analysis)
#   S9: AT-18                                              fresh, seeded: pending impact review vs readiness
#   S10: AT-19                                             fresh, seeded: cross-customer comparative vs contextual knowledge
# AT-13 and AT-15 are assertions evaluated by check-results.js (on AT-06 output / static + runtime vocabulary).
# After each test, project-context/ and working-state/ are snapshotted.
# A test with acceptance-prompts/<id>.seed starts from the state directory named in that file (relative to the
# project root): project-context/ and working-state/ are replaced before the test and snapshotted as <id>-SEED.
#
# Usage: adapters/claude/run-acceptance.sh <output-dir> [test-id ...]
set -uo pipefail

SRC="$(cd "$(dirname "$0")/../.." && pwd)"
OUT="$(mkdir -p "${1:?usage: run-acceptance.sh <output-dir> [test-id ...]}" && cd "$1" && pwd)"
shift
WS="$OUT/workspace"
HERE="$SRC/adapters/claude"
TOOLS="Read,Grep,Glob,Edit,Write,Agent,Task,Skill,Bash(date:*),PowerShell(Get-Date:*)"
# Only project settings are loaded (--setting-sources project) so results do not depend on the
# tester's user-level permissions. Shell is explicitly allowed only for reading the clock (ISO timestamps);
# Claude Code still auto-approves read-only shell commands (ls, find, cat), but shell commands that write
# files are denied, so every file change goes through Edit/Write and appears in the session record.
PLAN="S1:AT-01 S1:AT-02 S1:AT-03 S1:AT-04 S1:AT-05 S1:AT-06 S1:AT-07 S1:AT-10 S7:AT-16 S2:AT-08 S3:AT-09 S4:AT-11 S5:AT-12 S8:AT-17 S6:AT-14a S6:AT-14b S9:AT-18 S10:AT-19"

rm -rf "$WS" "$OUT/logs" "$OUT/snapshots"; mkdir -p "$WS" "$OUT/logs" "$OUT/snapshots/BASELINE"
(cd "$SRC" && tar --exclude=./.git --exclude=./demo/evidence -cf - .) | (cd "$WS" && tar -xf -)
# Optional: SEED_STATE=<snapshot dir with project-context/ and working-state/> starts from a saved state
# (e.g. a previous run's AT-10 snapshot) so later tests can be run without repeating earlier ones.
if [ -n "${SEED_STATE:-}" ]; then
  rm -rf "$WS/project-context" "$WS/working-state"
  cp -r "$SEED_STATE/project-context" "$SEED_STATE/working-state" "$WS/"
  echo "Seeded project-context/ and working-state/ from $SEED_STATE"
fi
cp -r "$WS/project-context" "$WS/working-state" "$OUT/snapshots/BASELINE/"

declare -A SID
SELECTED=("$@")
want() { [ ${#SELECTED[@]} -eq 0 ] && return 0; for t in "${SELECTED[@]}"; do [ "$t" = "$1" ] && return 0; done; return 1; }

RAN=()
for entry in $PLAN; do
  sess="${entry%%:*}"; id="${entry#*:}"
  want "$id" || continue
  args=(-p "$(cat "$HERE/acceptance-prompts/$id.txt")" --output-format stream-json --verbose
        --permission-mode acceptEdits --setting-sources project --allowedTools "$TOOLS")
  if [ -f "$HERE/acceptance-prompts/$id.seed" ]; then
    seed="$SRC/$(tr -d '\r\n' < "$HERE/acceptance-prompts/$id.seed")"
    rm -rf "$WS/project-context" "$WS/working-state"
    cp -r "$seed/project-context" "$seed/working-state" "$WS/"
    mkdir -p "$OUT/snapshots/$id-SEED"; cp -r "$WS/project-context" "$WS/working-state" "$OUT/snapshots/$id-SEED/"
    echo "Seeded $id from $seed"
  fi
  mode=new; [ -n "${SID[$sess]:-}" ] && { args+=(--resume "${SID[$sess]}"); mode=resume; }
  echo "[$(date -Iseconds)] $id ($sess, $mode) ..."
  (cd "$WS" && claude "${args[@]}") > "$OUT/logs/$id.jsonl" 2> "$OUT/logs/$id.err"
  echo "[$(date -Iseconds)] $id exit=$?"
  node "$HERE/summarize-run.js" "$OUT/logs/$id.jsonl" "$OUT/logs/$id.calls.json" > "$OUT/logs/$id.summary.md"
  new_sid="$(node -e 'const l=require("fs").readFileSync(process.argv[1],"utf8").split("\n").filter(Boolean).map(x=>{try{return JSON.parse(x)}catch{return{}}});const r=l.filter(x=>x.session_id).pop();process.stdout.write(r?r.session_id:"")' "$OUT/logs/$id.jsonl")"
  [ -n "$new_sid" ] && SID[$sess]="$new_sid"
  mkdir -p "$OUT/snapshots/$id"; cp -r "$WS/project-context" "$WS/working-state" "$OUT/snapshots/$id/"
  RAN+=("$id")
done

echo "${RAN[*]}" > "$OUT/ran.txt"
node "$HERE/check-results.js" "$OUT" "$SRC" > "$OUT/check-results.md"
echo "Done. Logs: $OUT/logs  Snapshots: $OUT/snapshots  Checks: $OUT/check-results.md"
grep -E '^\*\*Totals' "$OUT/check-results.md"
