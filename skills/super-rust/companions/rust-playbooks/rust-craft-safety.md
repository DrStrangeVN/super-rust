# Lane 4 — Core Rust Craft, Idioms, Async & Unsafe Audit

## Engine Loading Order
Read only the engine needed for the task at hand:
1. **Everyday idiomatic Rust rules (265 rules + checks):** `engines/leonardomso-rust/SKILL.md`
2. **Microsoft Pragmatic Rust Guidelines (AI-shaped architecture & API rules):** `engines/microsoft-rust/INDEX.md`
3. **Deep craft & design judgment (ownership, errors, type-driven design, concurrency, code review):** `engines/rewrite-rs/INDEX.md`
4. **Production service patterns (Apollo Router standard):** `engines/apollo-rust/SKILL.md`
5. **Async/Tokio internals & cancellation safety:** `engines/wshobson-rust-async/SKILL.md`
6. **Meta-problem domain knowledge tree:** `engines/actionbook-rust/INDEX.md`
7. **Mandatory whenever any `unsafe` block exists:** `engines/google-unsafe-rust/SKILL.md`

## Non-Negotiable Code Standards
- **Ownership & Borrowing:**
  - Accept `&str`, `&[T]`, `impl AsRef<Path>`, or `impl Into<...>` at API boundaries rather than forcing `&String` or `&Vec<T>`.
  - Reach for `Cow<'_, str>`, `Arc<str>`, `Bytes`, or `std::mem::take` before sprinkling `.clone()` to silence the borrow checker.
  - Box oversized enum variants so `size_of::<MyEnum>()` does not inflate every instance.
- **Type-Driven Correctness:**
  - Encode invariants in newtypes (`struct UserId(Uuid);`), enums, and typestate instead of boolean flags or raw strings ("make illegal states unrepresentable").
  - Prefer exhaustive `match` over `_ =>` on internal domain enums so compiler errors catch missing branches whenever a variant is added.
- **Errors & Panics:**
  - Library crates: typed enums via `thiserror`, implementing `std::error::Error + Send + Sync + 'static`.
  - Binary/CLI entrypoints: `anyhow::Result` with `.with_context(|| ...)` on every fallible IO/network boundary.
  - Zero `.unwrap()`, `.expect()`, `todo!()`, or unchecked slice indexing (`arr[i]`) in production code; use `.get(i)` and `?`.
- **Modern Stdlib First:**
  - Use `std::sync::OnceLock` / `std::sync::LazyLock` instead of `lazy_static` or `once_cell`.
  - Use `let Some(x) = opt else { return ... };` for clean early returns.
- **Unsafe Audit Gate:**
  - Prefer `#![deny(unsafe_code)]` at crate root unless FFI or proven profiling demands `unsafe`.
  - Every `unsafe` block must carry a `// SAFETY: ...` comment proving pointer validity, alignment, aliasing (no `&mut` overlap), lifetime bounds, and thread safety, verified against `engines/google-unsafe-rust/SKILL.md` and `cargo miri test` where applicable.

## Mandatory Local Ship Gate
```bash
cargo fmt --check
cargo clippy --all-targets --all-features -- -D warnings
cargo nextest run || cargo test
cargo audit
cargo deny check
```
