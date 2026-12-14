# Lane 2 — Desktop, macOS Native & Mobile Apps in Rust

## Framework Selection Matrix (Pick One Strongest Path)

| Requirement | Pick | Why & Entry Skills |
|---|---|---|
| **Fastest path with existing React / Tailwind / Vite / Next UI; ship macOS + Windows + Linux + iOS + Android** | **Tauri v2** | Tiny binary (~5–15 MB vs ~150 MB Electron), OS WebView, strict ACL capability security, official mobile targets (`cargo tauri ios/android`). Read `engines/tauri-skills/INDEX.md`. |
| **Native 120fps macOS / Desktop app, ultra-low RAM, Apple Tahoe 26 Liquid Glass aesthetics (T-App next-gen)** | **GPUI + `gpui-kit` + `gpui-liquid-glass`** | GPU-rendered directly on Metal (macOS) / Vulkan / DX12 via Zed's GPUI; native `NSGlassEffectView` on macOS 26+ with `NSVisualEffectView` fallback. Read `engines/gpui-kit/INDEX.md` + `engines/gpui-liquid-glass/SKILL.md`. |
| **100% Rust codebase (zero JS/TS) targeting Web + Desktop + iOS + Android with React-like RSX** | **Dioxus** | Single Rust component/signal tree (`use_signal`, `use_resource`, server functions) compiled to WebAssembly, desktop WebView/Blitz, and mobile. |
| **Lightweight engineering utility / overlay / real-time plot / audio tool** | **egui** or **Iced** or **Slint** | `egui` for instant immediate-mode dev tools; `Iced` for clean Elm-architecture desktop tools; `Slint` for embedded/industrial declarative UI. |

## Track A — Tauri v2 Production Blueprint
1. Bootstrap via `super-rust-scaffold tauri-app <name>` or `pnpm create tauri-app`.
2. Keep **all** privileged IO, filesystem, SQLite, networking, crypto, and heavy compute in `src-tauri/src/` as typed `#[tauri::command]` handlers returning `Result<T, AppError>` (serialized via `thiserror` + `serde::Serialize`).
3. Enforce Tauri v2 **Capabilities & ACL** (`src-tauri/capabilities/default.json`): grant minimal scopes (`fs:scope`, `shell:allow-execute` only for exact commands, never wildcard unrestricted shell).
4. Use `tauri::State<Arc<AppState>>` with `tokio::sync::RwLock` / `Mutex` or `parking_lot::Mutex` (never hold sync lock across `.await`).
5. For macOS distribution: configure `tauri.conf.json` (`bundle.macOS.minimumSystemVersion`, signing identity, hardened runtime entitlements, `.dmg` / updater signature) and coordinate visual polish with `super-ui` + icon `.icns` with `super-visual`.
6. Read only the exact Tauri plugin skill needed in `engines/tauri-skills/INDEX.md` (e.g., `tauri-app-tray`, `tauri-app-autostart`, `tauri-app-updater`, `tauri-app-deep-linking`, `tauri-app-sql`).

## Track B — Native macOS GPUI + Apple Liquid Glass (macOS 26 Tahoe)
1. Read `engines/gpui-kit/INDEX.md` (`skills/gpui-kit/SKILL.md` + `skills/gpui-kit-design-guides/SKILL.md`) for layout, theme tokens, inputs, tables, dialogs, and GPUI entity lifecycle (`cx.new`, `cx.update`, `cx.notify`).
2. When building macOS Liquid Glass sidebars, floating toolbars, or translucent capsules:
   - Read `engines/gpui-liquid-glass/SKILL.md` *(note: upstream body is written in Chinese; apply its concrete AppKit rules directly in English/Vietnamese code)*.
   - Use `NSGlassEffectView` / `NSGlassEffectContainerView` dynamically guarded on macOS 26+ (`@available` / runtime class lookup `NSClassFromString`), falling back cleanly to `NSVisualEffectView` on macOS 14–15.
   - Synchronize GPUI window transparency, titlebar appearance (`WindowTitlebar::appears_transparent`), clipping frames, zoom/resize hooks, and cleanup on window close to avoid retained Objective-C view leaks.
   - Coordinate palette, typography, contrast, and Inset Workspace spacing with `super-ui`.

## Track C — Dioxus Full-Stack Multi-Platform
- Structure as Cargo workspace: `crates/core` (pure Rust domain + tests), `crates/ui` (RSX components + signals), `crates/app` (target adapters: web/desktop/mobile).
- Keep business logic pure in `crates/core` so unit tests run natively with `cargo nextest run` without spinning up a GUI.

## Verification Checklist
- `cargo fmt --check && cargo clippy --all-targets -- -D warnings && cargo test`
- macOS `.app` bundle: verify `codesign --verify --deep --strict <App.app>` and visually inspect live running windows in both Light and Dark mode via `super-auto` (Peekaboo / Playwright).
