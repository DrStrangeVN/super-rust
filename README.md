# super-rust

**Unified Rust Engineering, App/Desktop/Web/Mobile Development, Performance/PGO Optimization, and Any-App-to-Rust Migration ("Rust Everything") Hub for Trí's `super-os` Fleet.**

## Install

```bash
cd ~/Projects/super-rust
bash scripts/install.sh
```

## 6 Engineering Lanes
1. **Rewrite & Migrate Anything to Rust** (`rust-anything`, `google-migrate-rust`, `rewrite-rs`) — Tauri v2 shell wrap, PyO3/NAPI-RS/WASM hot-path offload, piece-by-piece parity porting, and 100% Safe Rust + SIMD/PGO rewrites.
2. **Desktop, macOS Native & Mobile Apps** (`tauri-skills`, `gpui-kit`, `gpui-liquid-glass`, Dioxus/egui/Iced/Slint) — ultra-light Tauri v2 apps and 120fps macOS Tahoe 26 Liquid Glass GPUI apps.
3. **Web Full-Stack, Backend API, Edge & WASM** (Axum/Tokio/SQLx, Loco.rs, Leptos/Dioxus, Cloudflare `workers-rs`, `wasm-bindgen`).
4. **Core Rust Craft, Async & Unsafe Audit** (`leonardomso-rust`, `microsoft-rust`, `rewrite-rs`, `apollo-rust`, `google-unsafe-rust`, `wshobson-rust-async`, `actionbook-rust`).
5. **Extreme Performance, Binary Size & Profiling** (`perf-book` & `min-sized-rust` playbook: LTO, PGO, `opt-level`, `flamegraph`, `criterion`, `cargo-bloat`, `sccache`).
6. **CLI/TUI, Multi-Language FFI & Rust AI Agents** (`clap`, `ratatui`, UniFFI Swift/Kotlin, PyO3, NAPI-RS, `rig`, `candle`).

## CLI Commands Installed (`~/.local/bin/`)
- `super-rust-inspect <repo>` — Inspect any JS/TS/Electron/Python/Swift/Go/C/C++/Rust repo and recommend the optimal Rust migration tier.
- `super-rust-recommend --query "..." [--json]` — Route natural Vietnamese/English queries to exact playbook + 1–3 engine skills.
- `super-rust-scaffold <template> <name> [--dir <path>]` — Scaffold production-ready Rust projects (`cli-tool`, `axum-api`, `tauri-app`, `gpui-macos`, `dioxus-app`, `wasm-lib`, `napi-addon`, `pyo3-ext`, `workers-rs`).
- `super-rust-doctor` · `super-rust-sync [--validate]` · `super-rust-update [--sync]`
