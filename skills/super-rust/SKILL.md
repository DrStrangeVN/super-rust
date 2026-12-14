---
name: super-rust
description: Unified Rust Engineering, App/Desktop/Web/Mobile Development (Tauri v2, GPUI Liquid Glass, Dioxus, Leptos, Axum, Workers-rs, WASM), Performance/PGO Optimization, and Any-App-to-Rust Migration ("Rust Everything") Hub.
---

# super-rust

One complete Rust engineering & migration hub covering **Any-App-to-Rust Rewrites (`rust-anything` / Google `migrate-to-rust` / `rewrite-rs`)**, **Desktop & macOS Liquid Glass Apps (Tauri v2 / GPUI + `gpui-kit` / Dioxus)**, **Web, API, Cloudflare Edge & WASM (Axum / Loco / Leptos / `workers-rs`)**, **Production Rust Craft & Unsafe Review**, **Performance / Binary Size / PGO**, and **CLI/TUI, Multi-Language FFI (PyO3 / NAPI-RS / UniFFI) & Rust AI (`rig` / `candle`)**. Never bulk-load all 12 engines; enforce `overrides/preferences.md`.

## Rule 0 — Progressive Disclosure & Mandatory Execution Gate

1. Read `overrides/preferences.md`.
2. For an existing codebase (rewrite, optimize, or inspect): run `super-rust-inspect <path-to-repo>` first.
3. For any task or new app request: run `super-rust-recommend --query "<request>"` and read **ONLY** the returned playbook + 1–3 exact engine `SKILL.md` / `INDEX.md` files below.
4. For new projects: bootstrap cleanly via `super-rust-scaffold <template> <name>` (or Cargo workspace) so release profiles, lints, and CI hygiene start green.
5. Before reporting completion, run the Rust ship gate: `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo nextest run` (or `cargo test`), and `cargo audit` (plus `rust-anything gate` when porting an existing app).

## 6-Lane Quick Routing

| Lane | Scope | Read Entry Files |
|---|---|---|
| **1: Rewrite & Migrate Anything to Rust** | Port TS/JS/Electron/Python/Go/Swift/C/C++/Java apps to Rust (Tauri wrap, NAPI-RS/PyO3/WASM offload, piece-by-piece parity port, 100% Safe Rust + SIMD/PGO) | `companions/rust-playbooks/migrate-rustify.md` · `engines/rust-anything/SKILL.md` · `engines/google-migrate-rust/SKILL.md` · `engines/rewrite-rs/INDEX.md` |
| **2: Desktop, macOS Native & Mobile Apps** | Tauri v2 (macOS/Win/iOS/Android), Zed GPUI + `gpui-kit` + macOS 26 Tahoe Liquid Glass, Dioxus, egui/Iced/Slint | `companions/rust-playbooks/desktop-mobile-apps.md` · `engines/tauri-skills/INDEX.md` · `engines/gpui-kit/INDEX.md` · `engines/gpui-liquid-glass/SKILL.md` |
| **3: Web Full-Stack, API, Edge & WASM** | Axum + Tokio + SQLx, Loco.rs, Leptos / Dioxus Web SSR+WASM, Cloudflare `workers-rs`, `wasm-bindgen` | `companions/rust-playbooks/web-api-edge-wasm.md` · `engines/wshobson-rust-async/SKILL.md` · `engines/actionbook-rust/INDEX.md` |
| **4: Core Rust Craft, Async & Unsafe Audit** | 265 idiomatic rules, ownership, `thiserror`/`anyhow`, Microsoft Pragmatic Guidelines, Apollo patterns, Google `unsafe_rust_review` | `companions/rust-playbooks/rust-craft-safety.md` · `engines/leonardomso-rust/SKILL.md` · `engines/microsoft-rust/INDEX.md` · `engines/apollo-rust/SKILL.md` · `engines/google-unsafe-rust/SKILL.md` |
| **5: Extreme Performance, Binary Size & PGO** | Profiling (`flamegraph`, `criterion`), LLVM PGO/LTO, binary slimming (`min-sized-rust`), compile speedup (`sccache`/linker) | `companions/rust-playbooks/perf-size-profiling.md` · `engines/google-migrate-rust/SKILL.md` · `engines/rewrite-rs/INDEX.md` |
| **6: CLI/TUI, FFI & Rust AI Agents** | `clap` + `ratatui`, UniFFI (Swift/Kotlin), PyO3, NAPI-RS, `c2rust`, `rig` + `candle` local AI, release & codesign | `companions/rust-playbooks/cli-systems-ai-ffi.md` · `engines/rewrite-rs/INDEX.md` · `engines/actionbook-rust/INDEX.md` |

## Cross-Hub Links
- UI design systems & Apple Tahoe 26 Liquid Glass tokens → `super-ui` · App Icons/SVG/Diagrams → `super-visual` · SAST/Secret/Supply-Chain audit → `super-sec` · Original JS/TS/Swift/Cloudflare repo work → `super-dev` · Live Peekaboo/Playwright verification → `super-auto`

## CLI
`super-rust-inspect <repo>` · `super-rust-recommend --query "..."` · `super-rust-scaffold <template> <name>` · `super-rust-doctor` · `super-rust-update --sync` · `super-rust-sync --validate`
