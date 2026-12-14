# Lane 5 — Extreme Performance, Binary Size, Profiling & PGO

Distilled from `nnethercote/perf-book`, `johnthagen/min-sized-rust`, `google/skills/migrate-to-rust` (`pgo_and_telemetry_guide.md`), and `rewrite-rs` (`rust-performance`).

## Rule 1 — Measure First, Never Guess
1. Establish reproducible benchmarks before touching algorithms:
   - Microbenchmarks: `criterion` (or `divan`) with `std::hint::black_box`.
   - CLI / end-to-end wall-time: `hyperfine --warmup 3 '<old_cmd>' '<rust_cmd>'`.
   - CPU hotspots: `cargo flamegraph` or macOS Instruments (`xctrace` / `sample`).
   - Heap allocations & peak RSS: `dhat-rs` or `/usr/bin/time -l <binary>`.
   - Binary size breakdown: `cargo bloat --release --crates` and `cargo llvm-lines`.

## Rule 2 — Algorithmic & Memory-Layout Wins (Biggest Multipliers)
- **Eliminate hidden allocations:** hoist `Vec` / `String` buffers outside loops and call `.clear()` instead of reallocating; pre-size with `Vec::with_capacity(n)` / `HashMap::with_capacity(n)`.
- **Cache locality (SoA over AoS):** pack hot numeric fields into contiguous slices (`Vec<f32>` / `Vec<u32>`) so LLVM auto-vectorizes (NEON on Apple Silicon / AVX2 on x86_64).
- **Compact types & fast hashing:** shrink struct sizes (`#[repr(C)]` or field reordering; `SmallVec` / `CompactString` / `Box<str>`); use `rustc-hash` (`FxHashMap`) or `ahash` for non-adversarial internal maps instead of SipHash.
- **Zero-copy IO & parsing:** use `BufReader` / `BufWriter` (never unbuffered byte-by-byte IO), `memmap2` only with strict immutable-file safety guarantees, `bytes::Bytes`, and borrowed `serde` (`&'a str`).
- **Multi-core parallelism:** use `rayon` (`par_iter`) for CPU-bound batch loops; verify chunk granularity so synchronization overhead does not erase gains.
- **Fast allocator:** evaluate `mimalloc` or `tikv-jemallocator` on allocation-heavy multi-threaded servers/CLIs.

## Rule 3 — Release Profiles (`Cargo.toml`)

### Profile A: Maximum Speed (Servers, Engines, Compute CLIs)
```toml
[profile.release]
opt-level = 3
lto = "fat"
codegen-units = 1
strip = "symbols"
panic = "abort"
```

### Profile B: Minimum Binary / WASM Size (`min-sized-rust`)
```toml
[profile.release-small]
inherits = "release"
opt-level = "z"
lto = "fat"
codegen-units = 1
strip = true
panic = "abort"
```
*(For WASM, follow with `wasm-opt -Oz target.wasm -o target.opt.wasm`.)*

## Rule 4 — LLVM Profile-Guided Optimization (PGO)
For compute-heavy binaries (engines, compilers, parsers, migrated C++/Python workloads):
1. Build instrumented binary: `RUSTFLAGS="-Cprofile-generate=/tmp/pgo-data" cargo build --release`
2. Run representative production workload against the binary to emit `.profraw` files.
3. Merge profiles: `llvm-profdata merge -o /tmp/pgo-data/merged.profdata /tmp/pgo-data`
4. Rebuild optimized binary: `RUSTFLAGS="-Cprofile-use=/tmp/pgo-data/merged.profdata" cargo build --release`
5. Verify real speedup via `hyperfine` / `criterion` (typical gain: 5%–20% on branch-heavy code).

## Rule 5 — Fast Developer Compile Loop on macOS Apple Silicon
- Enable `sccache` globally or in `.cargo/config.toml`:
  ```toml
  [build]
  rustc-wrapper = "sccache"
  ```
- Split large apps into focused workspace crates so edits only recompile the leaf crate.
- Use `cargo check` / `cargo nextest run` during inner loops; disable unused default features on heavy crates (`tokio`, `reqwest`, `serde`, `sqlx`).
