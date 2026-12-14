# Lane 1 — Rewrite & Migrate Anything to Rust (`rustify`)

## Goal
Convert an existing app, web project, backend service, CLI, or hot module (TypeScript/JavaScript, Electron, Next.js/Vite, Python/FastAPI, Swift, Go, C/C++, Java) to Rust **fast and without behavioral regressions**.

## Step 0 — Always Inspect Before Touching Code
```bash
super-rust-inspect /path/to/target-repo
```
Use the inspector output to commit to **one** migration tier instead of a risky big-bang rewrite.

## 3-Tier Migration Decision Matrix

| Source Project | Recommended Tier | Target Stack | Speed & Risk Profile |
|---|---|---|---|
| **Electron / React / Vite / Next.js desktop app** | **Tier 1A: Shell Swap** | **Tauri v2** (`tauri-skills`) + Rust core commands | Keep existing web UI intact; replace Electron/Node backend with Rust commands (`#[tauri::command]`) in 1–2 days; cuts bundle & RAM by 5–15x. |
| **Slow Node/TS backend or CLI hot path** | **Tier 1B: Hot-Path Offload** | **NAPI-RS** (`napi-addon`) | Keep Express/Next/Node shell; move CPU-heavy parsing, crypto, image/video, or loops to compiled `.node` Rust addon. |
| **Slow Python / FastAPI / ML glue** | **Tier 1C: Hot-Path Offload** | **PyO3 + maturin** (`pyo3-ext`) | Keep Python ecosystem where needed; move hot loops/ETL/parsers to native Rust extension releasing the GIL (`py.allow_threads`). |
| **Browser / Cloudflare Workers compute engine** (e.g. game AI, audio DSP, codec) | **Tier 1D: WASM Offload** | **`wasm-bindgen` / `workers-rs`** (`wasm-lib`) | Compile compute core to `.wasm` (`wasm-pack build --target web --release`) and drop into existing React/TS/Workers app. |
| **Whole CLI / HTTP API / Library in TS, Python, Go, Swift, C, Java, Ruby, PHP, C#** | **Tier 2: Piece-by-Piece Parity Port** | **`rust-anything` CLI + `rewrite-rs` language spines** | Zero-regression incremental port: record original behavior → Rust front-door → port one unit at a time → `diff` → `bench` → `gate` → `app lift` into standalone pure Rust binary. |
| **Legacy C / C++ / Fortran / Java / Python compute kernel** | **Tier 3: 100% Safe Rust + SIMD/PGO** | **`google-migrate-rust`** | Blueprint → deterministic oracle tests → 100% Safe Rust SoA/SIMD refactor → LLVM PGO + LTO → telemetry & before/after benchmark report. |

## Mandatory Tier 2 Workflow (`rust-anything` + `rewrite-rs`)
1. Read `engines/rust-anything/SKILL.md` and the exact source language trap guide under `engines/rust-anything/languages/<lang>.md` (plus `engines/rewrite-rs/skills/porting/port-from-<lang>/SKILL.md` if available).
2. For a whole-app rewrite, read `engines/rust-anything/whole-app.md` before writing code.
3. Execute the strict verification sequence:
   - **Baseline & Record:** capture golden inputs/outputs or HTTP/CLI traces from the original app (`rust-anything analyze` / `record`).
   - **Bridge:** put a thin boundary or Rust front door in front of the original so callers never break.
   - **Port 1 Unit at a Time:** translate data models (`serde`), pure domain logic, then IO/async (`tokio`), never skipping edge cases (floating-point rounding, UTF-8 vs UTF-16 indexing, integer overflow, JSON null/undefined handling, timezone/locale, error exit codes).
   - **Differential Check (`diff` & `gate`):** replay recorded inputs against both original and Rust port; a unit is complete only when `diff` matches and `gate` passes.
   - **Lift & Retire:** once `rust-anything obligations <repo> --check` is empty, run `app lift` to produce the standalone Rust binary/crate.

## Mandatory Tier 3 Workflow (`google-migrate-rust`)
1. Read `engines/google-migrate-rust/SKILL.md` and `engines/google-migrate-rust/references/pgo_and_telemetry_guide.md`.
2. Establish baseline wall-time, RSS memory, and deterministic output hashes.
3. Port to 100% Safe Rust (`#![forbid(unsafe_code)]` where feasible), redesigning hot loops for cache locality (SoA / contiguous slices / Rayon / portable SIMD).
4. Apply LLVM PGO (`-Cprofile-generate` → representative workload → `llvm-profdata merge` → `-Cprofile-use`) + `lto = "fat"` and compare Before vs After numbers.

## Anti-Patterns to Reject
- Never delete or overwrite the original repo before parity tests and `gate` pass; build the Rust port in a sibling workspace/branch or clean `rust/` directory first.
- Never translate dynamic JS/Python dicts blindly into `serde_json::Value` everywhere — define strongly typed Rust structs/enums at the boundary.
- Never claim "faster in Rust" without a measured benchmark (`hyperfine` / `criterion` / `rust-anything bench`).
