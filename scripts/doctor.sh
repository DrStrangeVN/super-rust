#!/usr/bin/env bash
set -euo pipefail
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
REAL_HOME="$(python3 -c 'import pwd,os; print(pwd.getpwuid(os.getuid()).pw_dir)' 2>/dev/null || echo "$HOME")"
export RUSTUP_HOME="${RUSTUP_HOME:-$REAL_HOME/.rustup}"
export CARGO_HOME="${CARGO_HOME:-$REAL_HOME/.cargo}"
export PATH="$CARGO_HOME/bin:$REAL_HOME/.local/bin:/opt/homebrew/bin:$PATH"

ERRORS=0
for p in "$REAL_HOME/.agents/skills/super-rust" "$REAL_HOME/.gemini/config/skills/super-rust" "$REAL_HOME/.claude/skills/super-rust"; do
  [ -L "$p" ] && [ -f "$p/SKILL.md" ] && echo "[OK] link: $p" || { echo "[MISSING] $p"; ERRORS=$((ERRORS+1)); }
done
node "$REPO_DIR/scripts/sync.mjs" --validate || ERRORS=$((ERRORS+1))
node "$REPO_DIR/scripts/recommend.mjs" --self-test || ERRORS=$((ERRORS+1))
node "$REPO_DIR/scripts/inspect.mjs" --self-test || ERRORS=$((ERRORS+1))
node "$REPO_DIR/scripts/scaffold.mjs" --self-test || ERRORS=$((ERRORS+1))

for c in rustc cargo rustup rustfmt cargo-clippy rust-anything sccache cargo-nextest cargo-audit cargo-deny wasm-pack cargo-tauri; do
  command -v "$c" >/dev/null 2>&1 && echo "[OK] $c ($(command -v "$c"))" || echo "[INFO] $c missing"
done
[ "$ERRORS" -eq 0 ] && echo "Doctor finished cleanly." || exit 1
