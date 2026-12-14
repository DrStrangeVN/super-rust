# Lane 3 — Web Full-Stack, Backend API, Cloudflare Edge & WASM

## Stack Selector

| Use Case | Stack | Entry Point |
|---|---|---|
| **High-throughput REST / WebSocket / gRPC API** | **Axum + Tokio + Tower + SQLx** | `super-rust-scaffold axum-api <name>` · `engines/wshobson-rust-async/SKILL.md` |
| **Rapid full-stack SaaS (1-person Rails-like)** | **Loco.rs** (Axum + SeaORM + background jobs + mailer + auth) | Track via `trackedRuntimes.loco` |
| **Pure-Rust reactive Web App (SSR + Hydration / SPA)** | **Leptos** or **Dioxus Fullstack** | `cargo-leptos` / `dx` + `wasm32-unknown-unknown` |
| **Cloudflare Workers / Edge Rust** | **`cloudflare/workers-rs` + Wrangler** | `super-rust-scaffold workers-rs <name>` |
| **Drop-in Browser Compute Engine for JS/React/Next** | **`wasm-bindgen` + `wasm-pack`** | `super-rust-scaffold wasm-lib <name>` |

## Track A — Axum + Tokio + SQLx Production API Rules
1. **Workspace Layout:** keep pure domain models & services in `src/domain/` or `crates/core`, HTTP routing & extractors in `src/routes/`, persistence in `src/repo/`, and wiring + graceful shutdown in `src/main.rs`.
2. **State & Middleware:** share `AppState` via `Arc` (or cheap-clone struct holding `PgPool` / `SqlitePool`, config, HTTP client). Compose `tower_http` layers: `TraceLayer`, `TimeoutLayer`, `CompressionLayer`, `CorsLayer` (strict allowlist), `RequestBodyLimitLayer`.
3. **Structured Errors:** define one `ApiError` enum (`thiserror`) implementing `axum::response::IntoResponse` with RFC 7807 / consistent JSON envelope; never leak internal SQL or stack traces to clients.
4. **Database (`sqlx`):** use compile-time checked queries or strictly parameterized bindings (zero string-formatted SQL), explicit connection pool limits, and `sqlx::migrate!()` versioned migrations.
5. **Graceful Shutdown & Observability:** wire `tokio::signal` (`ctrl_c` + `SIGTERM`) to `axum::serve(...).with_graceful_shutdown(...)` and emit structured logs via `tracing` + `tracing-subscriber` (`EnvFilter`).
6. **Async Hygiene:** read `engines/wshobson-rust-async/SKILL.md` — offload CPU-bound work (>1ms) to `tokio::task::spawn_blocking` or Rayon; enforce bounded channels (`mpsc::channel(N)`) and explicit timeouts on every upstream call.

## Track B — Cloudflare Workers in Rust (`workers-rs`)
- Target `wasm32-unknown-unknown` with `worker` crate and `worker-build`.
- Keep bundle size small (`opt-level = "s"` or `"z"`, `lto = true`, `wasm-opt -Os`, disable unused `serde`/`regex` features) to stay well below Workers startup CPU & compressed size budgets.
- Prefer pure Rust logic inside a `core` crate so 100% of business rules are unit-tested natively with `cargo test`, while the `worker` crate stays a thin HTTP/WebSocket/Durable Object adapter.

## Track C — Browser WebAssembly (`wasm-bindgen` + `wasm-pack`)
- Minimize JS <-> WASM boundary crossings: batch data into contiguous typed arrays (`&[u8]`, `&[f32]`, `Uint8Array`) instead of passing thousands of small JS objects across the bridge.
- Build release bundles with `wasm-pack build --target web --release` and optimize with `wasm-opt -Oz` when shipping to web frontends.
- Export clean TypeScript declarations automatically via `wasm-bindgen` / `tsify` so React/Vite/Next frontends get full type safety.

## Verification Checklist
- Native unit + integration tests (`axum::Router` tested in-process via `tower::ServiceExt::oneshot`, zero flaky ports).
- `cargo clippy --all-targets -- -D warnings`, `cargo audit`, plus `super-sec-audit` on auth/CORS/secrets before deploy.
