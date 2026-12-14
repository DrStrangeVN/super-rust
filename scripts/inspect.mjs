#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const SKIP_DIRS = new Set([
  ".git", "node_modules", "target", "dist", "build", ".next", ".turbo",
  ".venv", "venv", "__pycache__", ".pytest_cache", "Pods", ".build", ".wrangler",
  "vendor", "third_party", "releases", "DerivedData", ".svelte-kit", ".nuxt",
]);

const EXT_LANG = {
  ".rs": "rust",
  ".ts": "typescript", ".tsx": "typescript", ".mts": "typescript",
  ".js": "javascript", ".jsx": "javascript", ".mjs": "javascript", ".cjs": "javascript",
  ".py": "python",
  ".swift": "swift",
  ".go": "go",
  ".c": "c", ".h": "c",
  ".cc": "cpp", ".cpp": "cpp", ".cxx": "cpp", ".hpp": "cpp",
  ".java": "java", ".kt": "kotlin",
  ".cs": "csharp", ".rb": "ruby", ".php": "php", ".sh": "shell",
};

function scanDir(root, maxFiles = 6000) {
  const counts = {};
  let totalFiles = 0;
  let totalLines = 0;
  const markers = new Set();

  function walk(dir, depth) {
    if (totalFiles >= maxFiles || depth > 8) return;
    let entries;
    try { entries = fs.readdirSync(dir, { withFileTypes: true }); } catch { return; }
    for (const ent of entries) {
      if (SKIP_DIRS.has(ent.name)) continue;
      const full = path.join(dir, ent.name);
      if (ent.isDirectory()) {
        if (ent.name === "src-tauri") markers.add("tauri");
        walk(full, depth + 1);
      } else if (ent.isFile()) {
        totalFiles++;
        const low = ent.name.toLowerCase();
        if (low === "cargo.toml") markers.add("cargo");
        if (low === "package.json") markers.add("node");
        if (low === "pyproject.toml" || low === "requirements.txt") markers.add("python");
        if (low === "go.mod") markers.add("go");
        if (low === "package.swift" || low.endsWith(".xcodeproj")) markers.add("swift");
        if (low === "cmakelists.txt" || low === "makefile") markers.add("c_cpp");
        if (low === "wrangler.toml" || low === "wrangler.jsonc" || low === "wrangler.json") markers.add("cloudflare");
        if (low === "tauri.conf.json") markers.add("tauri");

        const ext = path.extname(low);
        const lang = EXT_LANG[ext];
        if (lang) {
          counts[lang] = (counts[lang] || 0) + 1;
          try {
            const st = fs.statSync(full);
            if (st.size < 256 * 1024) {
              const txt = fs.readFileSync(full, "utf8");
              totalLines += txt.split(/\r?\n/).length;
            }
          } catch {}
        }
      }
    }
  }
  walk(root, 0);

  // Inspect root + workspace package.json files for framework hints
  const pkgCandidates = [path.join(root, "package.json")];
  for (const sub of ["apps", "packages"]) {
    const subDir = path.join(root, sub);
    if (!fs.existsSync(subDir)) continue;
    try {
      for (const child of fs.readdirSync(subDir, { withFileTypes: true })) {
        if (!child.isDirectory()) continue;
        const p = path.join(subDir, child.name, "package.json");
        if (fs.existsSync(p)) pkgCandidates.push(p);
      }
    } catch {}
  }
  for (const pkgPath of pkgCandidates) {
    if (!fs.existsSync(pkgPath)) continue;
    try {
      const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
      const deps = { ...(pkg.dependencies || {}), ...(pkg.devDependencies || {}) };
      if (deps.electron || deps["electron-builder"]) markers.add("electron");
      if (deps.next) markers.add("nextjs");
      if (deps.react || deps.vite || deps.vue || deps.svelte) markers.add("web-ui");
      if (deps["@tauri-apps/api"] || deps["@tauri-apps/cli"]) markers.add("tauri");
      if (deps.express || deps.fastify || deps.hono) markers.add("node-api");
      if (deps.wrangler || deps["@cloudflare/workers-types"]) markers.add("cloudflare");
    } catch {}
  }

  const cargoPath = path.join(root, "Cargo.toml");
  const rustCrates = [];
  if (fs.existsSync(cargoPath)) {
    try {
      const c = fs.readFileSync(cargoPath, "utf8");
      for (const k of ["tauri", "gpui", "dioxus", "leptos", "axum", "actix-web", "tokio", "wasm-bindgen", "worker", "pyo3", "napi", "clap", "ratatui", "rig-core", "candle-core"]) {
        if (new RegExp(`\\b${k}\\b`).test(c)) rustCrates.push(k);
      }
    } catch {}
  }

  return { counts, totalFiles, totalLines, markers: [...markers].sort(), rustCrates };
}

export function inspectRepo(targetPath) {
  const abs = path.resolve(targetPath);
  if (!fs.existsSync(abs)) throw new Error(`Path does not exist: ${abs}`);
  const scan = scanDir(abs);
  const langs = Object.entries(scan.counts).sort((a, b) => b[1] - a[1]);
  const primaryLang = langs[0]?.[0] || "unknown";
  const m = new Set(scan.markers);

  let mode = "unknown";
  let strategy = "";
  let recommendedLane = "migrate-rustify";
  let nextCommands = [];
  let risks = [];

  if (m.has("cargo") && primaryLang === "rust") {
    mode = "existing-rust";
    recommendedLane = "rust-craft-safety";
    strategy = "Native Rust codebase detected — optimize with 265 idiomatic rules, clippy -D warnings, cargo-audit, and profiling/PGO.";
    nextCommands = [
      "cargo fmt --check",
      "cargo clippy --all-targets -- -D warnings",
      "cargo nextest run || cargo test",
      "cargo audit",
    ];
  } else if (m.has("electron")) {
    mode = "tier-1a-electron-to-tauri";
    recommendedLane = "desktop-mobile-apps";
    strategy = "Electron desktop app detected — fastest conversion is Tier 1A (Tauri v2 shell swap: keep React/Vite UI, port Electron IPC & Node FS/backend into #[tauri::command] Rust). Optional Tier 2: native GPUI + Liquid Glass rewrite.";
    nextCommands = [
      "super-rust-recommend --query \"chuyen electron sang tauri v2\"",
      "pnpm create tauri-app (or super-rust-scaffold tauri-app <name>)",
    ];
    risks = ["Audit Node native modules / Electron preload IPC channels before replacing with Tauri capabilities ACL."];
  } else if (m.has("cloudflare") && (primaryLang === "typescript" || primaryLang === "javascript")) {
    mode = "tier-1d-edge-wasm-or-workers-rs";
    recommendedLane = "web-api-edge-wasm";
    strategy = "Cloudflare Workers JS/TS repo detected — Tier 1D: compile CPU-hot engine to WASM via wasm-bindgen/wasm-pack, OR port Worker routes cleanly to cloudflare/workers-rs.";
    nextCommands = [
      "super-rust-recommend --query \"cloudflare workers rust wasm\"",
      "super-rust-scaffold wasm-lib <core-name>",
    ];
    risks = ["Watch Cloudflare Workers WASM bundle size (<3 MB compressed) and Durable Object SQLite/WebSocket bindings."];
  } else if (m.has("web-ui") || m.has("nextjs")) {
    mode = "tier-1-web-to-tauri-or-wasm";
    recommendedLane = "migrate-rustify";
    strategy = "Web frontend/fullstack repo detected — Option A: package into ultra-light native Desktop/Mobile app with Tauri v2 + Rust backend; Option B: offload hot compute to WASM; Option C: rewrite backend API to Axum/Tokio via rust-anything.";
    nextCommands = [
      "super-rust-recommend --query \"chuyen web thanh app rust tauri\"",
      "rust-anything analyze .",
    ];
    risks = ["SSR-only Next.js API routes must be split into static export + Rust/Axum or Tauri commands."];
  } else if (primaryLang === "python" || (m.has("python") && !m.has("node") && primaryLang !== "c" && primaryLang !== "cpp")) {
    mode = "tier-1c-or-2-python-to-rust";
    recommendedLane = "migrate-rustify";
    strategy = "Python repo detected — Tier 1C: accelerate hot modules with PyO3 + maturin (zero rewrite of ML glue), OR Tier 2: full piece-by-piece standalone Rust binary via rust-anything (record -> port -> diff -> gate -> app lift).";
    nextCommands = [
      "super-rust-recommend --query \"python sang rust pyo3\"",
      "rust-anything analyze . --lang python",
    ];
    risks = ["Check dynamic typing, C-extension deps (numpy/torch), and GIL release boundaries."];
  } else if (primaryLang === "typescript" || primaryLang === "javascript" || m.has("node")) {
    mode = "tier-1b-or-2-ts-to-rust";
    recommendedLane = "migrate-rustify";
    strategy = "TypeScript/Node.js repo detected — Tier 1B: offload hot loops via NAPI-RS native addon, OR Tier 2: full piece-by-piece rewrite to standalone Rust CLI/Axum server via rust-anything.";
    nextCommands = [
      "super-rust-recommend --query \"typescript nodejs sang rust\"",
      "rust-anything analyze . --lang typescript",
    ];
    risks = ["Watch JS UTF-16 string indexing, IEEE-754 number quirks, and undefined vs null JSON serialization."];
  } else if (primaryLang === "c" || primaryLang === "cpp") {
    mode = "tier-3-legacy-to-safe-rust-pgo";
    recommendedLane = "migrate-rustify";
    strategy = "C/C++ codebase detected — Tier 3: migrate to 100% Safe Rust with SoA/SIMD + LLVM PGO via Google migrate-to-rust + rewrite-rs (or c2rust bootstrap).";
    nextCommands = [
      "super-rust-recommend --query \"c++ to safe rust pgo\"",
      "rust-anything analyze .",
    ];
    risks = ["Lock deterministic golden outputs before replacing pointer arithmetic and manual memory management."];
  } else if (primaryLang === "swift" || primaryLang === "go" || primaryLang === "java" || primaryLang === "kotlin") {
    mode = "tier-2-piece-by-piece-rust-anything";
    recommendedLane = "migrate-rustify";
    strategy = `${primaryLang.toUpperCase()} codebase detected — Tier 2: run rust-anything piece-by-piece parity port (or UniFFI shared Rust core for Swift/Kotlin mobile & macOS apps).`;
    nextCommands = [
      "super-rust-recommend --query \"rust-anything rewrite\"",
      `rust-anything analyze . --lang ${primaryLang}`,
    ];
    risks = ["For Swift macOS/iOS apps, keep native UI shell or GPUI Liquid Glass while moving core engine into a UniFFI Rust crate."];
  } else {
    mode = "greenfield-or-mixed";
    recommendedLane = "rust-craft-safety";
    strategy = "Mixed or minimal project — scaffold a clean Rust workspace with super-rust-scaffold.";
    nextCommands = ["super-rust-scaffold --list"];
  }

  return {
    path: abs,
    primaryLang,
    languageBreakdown: Object.fromEntries(langs),
    totalFiles: scan.totalFiles,
    approxSourceLines: scan.totalLines,
    markers: scan.markers,
    rustCrates: scan.rustCrates,
    migrationMode: mode,
    recommendedLane,
    strategy,
    nextCommands,
    risks,
  };
}

function runSelfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "super-rust-inspect-"));
  try {
    const eDir = path.join(tmp, "electron-app");
    fs.mkdirSync(eDir);
    fs.writeFileSync(path.join(eDir, "package.json"), JSON.stringify({ dependencies: { electron: "^32.0.0", react: "^19.0.0" } }));
    fs.writeFileSync(path.join(eDir, "main.ts"), "export const x = 1;\n");
    const r1 = inspectRepo(eDir);
    if (r1.migrationMode !== "tier-1a-electron-to-tauri") throw new Error(`Expected electron-to-tauri, got ${r1.migrationMode}`);

    const pDir = path.join(tmp, "py-app");
    fs.mkdirSync(pDir);
    fs.writeFileSync(path.join(pDir, "pyproject.toml"), "[project]\nname='demo'\n");
    fs.writeFileSync(path.join(pDir, "app.py"), "def run():\n    return 42\n");
    const r2 = inspectRepo(pDir);
    if (r2.migrationMode !== "tier-1c-or-2-python-to-rust") throw new Error(`Expected python-to-rust, got ${r2.migrationMode}`);

    const rsDir = path.join(tmp, "rs-app");
    fs.mkdirSync(rsDir);
    fs.writeFileSync(path.join(rsDir, "Cargo.toml"), "[package]\nname='demo'\n[dependencies]\naxum='0.8'\n");
    fs.writeFileSync(path.join(rsDir, "main.rs"), "fn main() {}\n");
    const r3 = inspectRepo(rsDir);
    if (r3.migrationMode !== "existing-rust" || !r3.rustCrates.includes("axum")) throw new Error(`Expected existing-rust with axum`);

    console.log("Inspector self-test passed: 3/3 repo profiles verified (Electron->Tauri, Python->Rust, Existing Rust).");
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isEntry) {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: super-rust-inspect <repo-path> [--json] | --self-test");
    process.exit(0);
  }
  if (args.includes("--self-test")) {
    runSelfTest();
    process.exit(0);
  }
  const asJson = args.includes("--json");
  const target = args.find((a) => !a.startsWith("-")) || ".";
  const out = inspectRepo(target);
  if (asJson) console.log(JSON.stringify(out, null, 2));
  else {
    console.log(`=== super-rust Repo Inspector ===`);
    console.log(`Target:    ${out.path}`);
    console.log(`Primary:   ${out.primaryLang} (${out.totalFiles} files, ~${out.approxSourceLines} LOC)`);
    console.log(`Markers:   ${out.markers.join(", ") || "none"}`);
    if (out.rustCrates.length) console.log(`Crates:    ${out.rustCrates.join(", ")}`);
    console.log(`Mode:      ${out.migrationMode}`);
    console.log(`Lane:      ${out.recommendedLane}`);
    console.log(`Strategy:  ${out.strategy}`);
    console.log(`Next:`);
    for (const c of out.nextCommands) console.log(`  - ${c}`);
    if (out.risks.length) {
      console.log(`Watchouts:`);
      for (const r of out.risks) console.log(`  - ${r}`);
    }
  }
}
