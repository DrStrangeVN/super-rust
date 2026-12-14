# Lane 6 — CLI/TUI, Multi-Language FFI & Rust AI Agents

## Track A — World-Class CLI & TUI Tools (`uv` / `ripgrep` / `ast-grep` standard)
- **CLI Parsing:** `clap` v4 with `#[derive(Parser, Subcommand)]`, shell completions (`clap_complete`), structured `--json` mode for agent/script automation, proper exit codes (`0` ok, `1` runtime error, `2` usage error), and `NO_COLOR` / TTY detection.
- **Terminal UI:** `ratatui` + `crossterm` with clean panic hook that always restores raw terminal mode on exit/crash.
- **Architecture:** keep `src/main.rs` thin (<40 lines: parse args, call `lib::run()`, format error & exit); put all testable logic in `src/lib.rs`.
- **Testing:** `assert_cmd` + `predicates` + `tempfile` for deterministic black-box CLI integration tests.
- **Fast bootstrap:** `super-rust-scaffold cli-tool <name>`.

## Track B — Multi-Language FFI (Embed Rust Inside Any Existing App)

| Host Ecosystem | Bridge Crate | Best Use & Critical Rules |
|---|---|---|
| **Swift / macOS / iOS T-Apps** | **UniFFI (`mozilla/uniffi-rs`)** | Share one Rust engine across macOS SwiftUI, iOS, Android/Kotlin, and Python with generated idiomatic Swift bindings (`async/await`, typed errors, `Sendable`). |
| **Node.js / TypeScript / Electron** | **NAPI-RS (`napi-rs/napi-rs`)** | Zero-boilerplate `.node` native addons + automatic `.d.ts` TypeScript definitions; offload hot loops to Tokio/Rayon without blocking the Node event loop. (`super-rust-scaffold napi-addon <name>`) |
| **Python / FastAPI / Data** | **PyO3 + `maturin`** | Native Python wheels in seconds; release the GIL (`py.allow_threads(...)`) on CPU/IO work and convert Rust errors cleanly into Python exceptions. (`super-rust-scaffold pyo3-ext <name>`) |
| **Legacy C / C++** | **`cxx` / `bindgen` / `cbindgen` / `c2rust`** | Prefer safe `cxx` bridges over raw `extern "C"` wherever C++ is involved; never let panics unwind across `extern "C"` (`std::panic::catch_unwind`); audit every raw pointer via `engines/google-unsafe-rust/SKILL.md`. |

## Track C — AI Agents & Local ML Inference in Rust
- **LLM & Tool-Calling Agents (`0xPlaygrounds/rig`):** build typed, low-latency, single-binary AI agents, RAG pipelines, MCP clients/servers (`rmcp`), and multi-provider orchestrators without Python runtime overhead.
- **Local ML Inference (`huggingface/candle` or `ort` ONNX Runtime):** run quantized embeddings, Whisper/STT, vision, or small LLMs directly on Apple Silicon Metal (`candle` `metal` feature) inside Tauri/GPUI/CLI apps.

## Track D — Packaging, Supply Chain & Release Hygiene
- Audit dependencies before shipping: `cargo audit` (CVEs) + `cargo deny check` (licenses, duplicate crates, advisories).
- Release automation: `cargo-release` or `cargo-dist` for cross-platform archives + Homebrew formulas; on macOS, sign shipped binaries/apps (`codesign --verify --deep --strict`) before distribution.
