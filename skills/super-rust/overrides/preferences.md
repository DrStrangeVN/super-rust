# super-rust Engineering Constitution & Preferences

Enforce across every Rust build, desktop/web/mobile app, FFI bridge, and codebase-to-Rust migration:

1. **Ground Truth & Toolchain Check First:** Ensure `$HOME/.cargo/bin` (real home `/Users/steven/.cargo/bin`) is on `PATH` and verify `rustc`, `cargo`, `clippy`, and `rustfmt` versions before writing or claiming any build passes.
2. **Safe, Idiomatic Rust by Default:**
   - Never use `.unwrap()` or `.expect()` in production library or request-handling paths; use `thiserror` for structured domain/library errors and `anyhow` with `.context(...)` only at binary/CLI boundaries.
   - Prefer borrowing (`&T`, `&str`, `&[T]`, `Cow<'_, str>`) over `.clone()` unless ownership transfer is necessary.
   - Avoid `unsafe` unless required by FFI or proven hot-path profiling; any `unsafe` block must include a concrete `// SAFETY:` invariant comment and pass `engines/google-unsafe-rust/SKILL.md` review.
   - Never hold `std::sync::Mutex` / non-`Send` guards across `.await` points.
3. **Pragmatic Migration Tiering ("Rust Everything" without Big-Bang Regressions):**
   - Always run `super-rust-inspect <repo>` before rewriting an existing app or web project.
   - Choose the fastest shippable tier that matches Trí's goal:
     - **Tier 1 (Fast Shell / Hot-Path):** Wrap Electron/React/Vite/Next apps with **Tauri v2**, or offload hot loops via **NAPI-RS** (Node/TS), **PyO3** (Python), or **wasm-bindgen** (Browser/Edge).
     - **Tier 2 (Piece-by-Piece Parity Port):** Use `rust-anything` (`record` → `bridge` → `port` → `diff` → `bench` → `gate` → `app lift`) + `rewrite-rs` language spines so behavior matches the original 1-to-1 at every step.
     - **Tier 3 (100% Safe Rust + SIMD/PGO):** Re-architect data layout (SoA/SIMD) and tune LLVM PGO + LTO per `google-migrate-rust`.
4. **macOS Apple Silicon & T-App Craft:**
   - Default host target is `aarch64-apple-darwin` (Apple Silicon). For macOS desktop apps, match `super-ui` minimalist Apple Liquid Glass (macOS 26 Tahoe via `NSGlassEffectView` in GPUI or native vibrancy in Tauri v2) and avoid bloated Electron-style chrome.
5. **Mandatory Ship Gate:**
   - Every code deliverable must compile cleanly and pass: `cargo fmt --check`, `cargo clippy --all-targets -- -D warnings`, `cargo nextest run` (fallback `cargo test`), and `cargo audit` (when `Cargo.lock` exists).
   - Release profiles for shipping binaries default to `lto = "thin"` (or `"fat"` for max perf), `codegen-units = 1`, `strip = true`, and explicit panic strategy.
6. **Cross-Hub Routing:**
   - Visual/UI polish & Liquid Glass tokens → `super-ui`
   - App icons, `.iconset`, SVG & architecture diagrams → `super-visual`
   - Secret/SAST & supply-chain security → `super-sec`
   - Legacy JS/TS/Python/Swift/Cloudflare side work → `super-dev`
   - Live desktop/web runtime testing (Peekaboo / Playwright) → `super-auto`
