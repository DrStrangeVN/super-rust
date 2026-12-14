#!/usr/bin/env node
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const COMMON_CONFIGS = {
  "rustfmt.toml": `edition = "2024"\nmax_width = 100\nuse_field_init_shorthand = true\n`,
  "clippy.toml": `cognitive-complexity-threshold = 20\ntoo-many-arguments-threshold = 7\nallow-expect-in-tests = true\nallow-unwrap-in-tests = true\n`,
  ".cargo/config.toml": `[build]\n# Uncomment if sccache is installed:\n# rustc-wrapper = "sccache"\n`,
  "deny.toml": `[advisories]\nignore = []\n\n[licenses]\nallow = ["MIT", "Apache-2.0", "Apache-2.0 WITH LLVM-exception", "BSD-2-Clause", "BSD-3-Clause", "ISC", "Zlib", "Unicode-3.0", "BSL-1.0"]\n\n[bans]\nmultiple-versions = "warn"\n`,
  ".gitignore": `/target\nCargo.lock\n.DS_Store\n.env\n`,
};

const RELEASE_PROFILE = `
[profile.release]
opt-level = 3
lto = "thin"
codegen-units = 1
strip = "symbols"
panic = "abort"

[lints.rust]
unsafe_code = "forbid"

[lints.clippy]
all = { level = "warn", priority = -1 }
unwrap_used = "deny"
expect_used = "warn"
`;

function safeCrateName(name) {
  return name.toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "") || "rust-app";
}

function modName(crateName) {
  return crateName.replace(/-/g, "_");
}

function buildTemplates(rawName) {
  const name = safeCrateName(rawName);
  const lib = modName(name);
  return {
    "cli-tool": {
      desc: "Production Rust CLI (clap + anyhow + thiserror + JSON output + unit tests)",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\nanyhow = "1"\nclap = { version = "4", features = ["derive"] }\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"\nthiserror = "2"\n${RELEASE_PROFILE}`,
        "src/lib.rs": `use serde::Serialize;\nuse thiserror::Error;\n\n#[derive(Debug, Error)]\npub enum AppError {\n    #[error("input must not be empty")]\n    EmptyInput,\n}\n\n#[derive(Debug, Serialize, PartialEq, Eq)]\npub struct Report {\n    pub message: String,\n    pub length: usize,\n}\n\npub fn run(input: &str) -> Result<Report, AppError> {\n    let trimmed = input.trim();\n    if trimmed.is_empty() {\n        return Err(AppError::EmptyInput);\n    }\n    Ok(Report {\n        message: format!("ok: {trimmed}"),\n        length: trimmed.chars().count(),\n    })\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn trims_and_counts() {\n        let r = run("  rust  ").expect("valid input");\n        assert_eq!(r.message, "ok: rust");\n        assert_eq!(r.length, 4);\n    }\n\n    #[test]\n    fn rejects_empty() {\n        assert!(matches!(run("   "), Err(AppError::EmptyInput)));\n    }\n}\n`,
        "src/main.rs": `use anyhow::Context;\nuse clap::Parser;\n\n#[derive(Debug, Parser)]\n#[command(name = "${name}", version, about = "Fast Rust CLI tool")]\nstruct Cli {\n    /// Input text to process\n    #[arg(default_value = "hello")]\n    input: String,\n\n    /// Emit machine-readable JSON\n    #[arg(long)]\n    json: bool,\n}\n\nfn main() -> anyhow::Result<()> {\n    let cli = Cli::parse();\n    let report = ${lib}::run(&cli.input).context("processing CLI input")?;\n    if cli.json {\n        println!("{}", serde_json::to_string_pretty(&report)?);\n    } else {\n        println!("{} ({} chars)", report.message, report.length);\n    }\n    Ok(())\n}\n`,
      },
    },
    "axum-api": {
      desc: "High-throughput Axum + Tokio REST API with structured errors & graceful shutdown",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\nanyhow = "1"\naxum = "0.8"\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"\nthiserror = "2"\ntokio = { version = "1", features = ["macros", "rt-multi-thread", "signal"] }\ntower-http = { version = "0.6", features = ["trace", "timeout", "compression-gzip"] }\ntracing = "0.1"\ntracing-subscriber = { version = "0.3", features = ["env-filter"] }\n\n[dev-dependencies]\ntower = { version = "0.5", features = ["util"] }\n${RELEASE_PROFILE}`,
        "src/lib.rs": `use axum::{Json, Router, http::StatusCode, response::IntoResponse, routing::get};\nuse serde::Serialize;\nuse std::time::Duration;\nuse tower_http::timeout::TimeoutLayer;\n\n#[derive(Debug, Serialize)]\npub struct Health {\n    pub status: &'static str,\n    pub service: &'static str,\n}\n\nasync fn health() -> impl IntoResponse {\n    (StatusCode::OK, Json(Health { status: "ok", service: "${name}" }))\n}\n\npub fn build_router() -> Router {\n    Router::new()\n        .route("/health", get(health))\n        .layer(TimeoutLayer::with_status_code(StatusCode::REQUEST_TIMEOUT, Duration::from_secs(30)))\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    use axum::body::Body;\n    use axum::http::Request;\n    use tower::ServiceExt;\n\n    #[tokio::test]\n    async fn health_returns_200() {\n        let resp = build_router()\n            .oneshot(Request::builder().uri("/health").body(Body::empty()).expect("req"))\n            .await\n            .expect("resp");\n        assert_eq!(resp.status(), StatusCode::OK);\n    }\n}\n`,
        "src/main.rs": `use std::net::SocketAddr;\nuse tracing_subscriber::EnvFilter;\n\n#[tokio::main]\nasync fn main() -> anyhow::Result<()> {\n    tracing_subscriber::fmt()\n        .with_env_filter(EnvFilter::try_from_default_env().unwrap_or_else(|_| "info".into()))\n        .init();\n\n    let addr: SocketAddr = std::env::var("BIND_ADDR")\n        .unwrap_or_else(|_| "127.0.0.1:8080".to_string())\n        .parse()?;\n    let listener = tokio::net::TcpListener::bind(addr).await?;\n    tracing::info!(%addr, "listening");\n    axum::serve(listener, ${lib}::build_router())\n        .with_graceful_shutdown(async {\n            let _ = tokio::signal::ctrl_c().await;\n        })\n        .await?;\n    Ok(())\n}\n`,
      },
    },
    "wasm-lib": {
      desc: "Browser / JS WebAssembly core crate (wasm-bindgen + tiny release profile)",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[lib]\ncrate-type = ["cdylib", "rlib"]\n\n[dependencies]\nserde = { version = "1", features = ["derive"] }\nwasm-bindgen = "0.2"\n\n[profile.release]\nopt-level = "z"\nlto = true\ncodegen-units = 1\nstrip = true\npanic = "abort"\n`,
        "src/lib.rs": `use wasm_bindgen::prelude::*;\n\n#[wasm_bindgen]\npub fn sum_f64(values: &[f64]) -> f64 {\n    values.iter().copied().sum()\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n\n    #[test]\n    fn sums_slice() {\n        assert_eq!(sum_f64(&[1.5, 2.5, 6.0]), 10.0);\n    }\n}\n`,
        "README.md": `# ${name} (WASM Core)\n\nBuild for Web / React / Vite / Next.js:\n\`\`\`bash\nwasm-pack build --target web --release\n\`\`\`\n`,
      },
    },
    "tauri-app": {
      desc: "Tauri v2 Rust backend spine + strict capability ACL starter",
      files: {
        ...COMMON_CONFIGS,
        "README.md": `# ${name} (Tauri v2)\n\nRun \`pnpm create tauri-app\` or wire your existing React/Vite/Next.js frontend into \`dist/\` and run \`cargo tauri dev\`.\n`,
        "src-tauri/Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[build-dependencies]\ntauri-build = { version = "2", features = [] }\n\n[dependencies]\nserde = { version = "1", features = ["derive"] }\nserde_json = "1"\ntauri = { version = "2", features = [] }\nthiserror = "2"\n${RELEASE_PROFILE}`,
        "src-tauri/build.rs": `fn main() {\n    tauri_build::build();\n}\n`,
        "src-tauri/tauri.conf.json": JSON.stringify({
          "$schema": "https://schema.tauri.app/config/2",
          productName: name,
          version: "0.1.0",
          identifier: `com.drstrange.${lib}`,
          build: { frontendDist: "../dist" },
          app: { windows: [{ title: name, width: 1120, height: 740, resizable: true }] },
          bundle: { active: true, targets: "all" },
        }, null, 2) + "\n",
        "src-tauri/capabilities/default.json": JSON.stringify({
          "$schema": "../gen/schemas/desktop-schema.json",
          identifier: "default",
          description: "Least-privilege default capability",
          windows: ["main"],
          permissions: ["core:default"],
        }, null, 2) + "\n",
        "src-tauri/src/main.rs": `#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]\n\n#[tauri::command]\nfn ping(name: &str) -> Result<String, String> {\n    let clean = name.trim();\n    if clean.is_empty() {\n        return Err("name must not be empty".to_string());\n    }\n    Ok(format!("pong from Rust: {clean}"))\n}\n\nfn main() {\n    tauri::Builder::default()\n        .invoke_handler(tauri::generate_handler![ping])\n        .run(tauri::generate_context!())\n        .expect("error running tauri application");\n}\n`,
      },
    },
    "gpui-macos": {
      desc: "Native 120fps macOS Rust app skeleton targeting Zed GPUI + gpui-kit + Tahoe Liquid Glass",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\nanyhow = "1"\nthiserror = "2"\n# Add gpui and gpui-component (longbridge/gpui-kit) pinned to compatible revs per engines/gpui-kit/INDEX.md\n${RELEASE_PROFILE}`,
        "README.md": `# ${name} (GPUI Native macOS App)\n\nRead \`super-rust\` Lane 2 (\`desktop-mobile-apps.md\`), \`engines/gpui-kit/INDEX.md\`, and \`engines/gpui-liquid-glass/SKILL.md\` to pin the matching \`gpui\` + \`gpui-component\` crate versions and attach \`NSGlassEffectView\` on macOS 26+.\n`,
        "src/lib.rs": `pub fn app_title() -> &'static str {\n    "${name}"\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn title_non_empty() {\n        assert!(!app_title().is_empty());\n    }\n}\n`,
        "src/main.rs": `fn main() {\n    println!("Bootstrap {} — wire GPUI Application::new() per super-rust Lane 2.", ${lib}::app_title());\n}\n`,
      },
    },
    "dioxus-app": {
      desc: "Pure-Rust multi-platform workspace (crates/core + Dioxus UI starter)",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[workspace]\nresolver = "2"\nmembers = ["crates/core"]\n`,
        "crates/core/Cargo.toml": `[package]\nname = "${name}-core"\nversion = "0.1.0"\nedition = "2024"\n\n[dependencies]\nserde = { version = "1", features = ["derive"] }\nthiserror = "2"\n`,
        "crates/core/src/lib.rs": `pub fn greet(target: &str) -> String {\n    format!("Hello, {}!", target.trim())\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn greets_cleanly() {\n        assert_eq!(greet(" Dioxus "), "Hello, Dioxus!");\n    }\n}\n`,
        "README.md": `# ${name} (Dioxus Workspace)\n\nPure domain logic lives in \`crates/core\`. Add \`crates/ui\` with \`dioxus\` targeting web, desktop, and mobile.\n`,
      },
    },
    "napi-addon": {
      desc: "Node.js / TypeScript native Rust addon starter (NAPI-RS)",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[lib]\ncrate-type = ["cdylib", "rlib"]\n\n[dependencies]\nnapi = { version = "2", default-features = false, features = ["napi8"] }\nnapi-derive = "2"\n\n[build-dependencies]\nnapi-build = "2"\n${RELEASE_PROFILE}`,
        "build.rs": `fn main() {\n    napi_build::setup();\n}\n`,
        "src/lib.rs": `use napi_derive::napi;\n\n#[napi]\npub fn fast_sum(nums: Vec<f64>) -> f64 {\n    nums.into_iter().sum()\n}\n\n#[cfg(test)]\nmod tests {\n    use super::*;\n    #[test]\n    fn computes_sum() {\n        assert_eq!(fast_sum(vec![2.0, 3.5]), 5.5);\n    }\n}\n`,
      },
    },
    "pyo3-ext": {
      desc: "Python native extension module starter (PyO3 + maturin)",
      files: {
        ...COMMON_CONFIGS,
        "pyproject.toml": `[build-system]\nrequires = ["maturin>=1.7,<2.0"]\nbuild-backend = "maturin"\n\n[project]\nname = "${name}"\nrequires-python = ">=3.10"\n`,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[lib]\nname = "${lib}"\ncrate-type = ["cdylib", "rlib"]\n\n[dependencies]\npyo3 = { version = "0.23", features = ["extension-module"] }\n${RELEASE_PROFILE}`,
        "src/lib.rs": `use pyo3::prelude::*;\n\n#[pyfunction]\nfn sum_list(values: Vec<f64>) -> f64 {\n    values.into_iter().sum()\n}\n\n#[pymodule]\nfn ${lib}(m: &Bound<'_, PyModule>) -> PyResult<()> {\n    m.add_function(wrap_pyfunction!(sum_list, m)?)?;\n    Ok(())\n}\n`,
      },
    },
    "workers-rs": {
      desc: "Cloudflare Workers 100% Rust edge app starter (workers-rs)",
      files: {
        ...COMMON_CONFIGS,
        "Cargo.toml": `[package]\nname = "${name}"\nversion = "0.1.0"\nedition = "2024"\n\n[lib]\ncrate-type = ["cdylib", "rlib"]\n\n[dependencies]\nworker = "0.5"\nserde = { version = "1", features = ["derive"] }\n\n[profile.release]\nopt-level = "s"\nlto = true\nstrip = true\ncodegen-units = 1\n`,
        "wrangler.toml": `name = "${name}"\nmain = "build/worker/shim.mjs"\ncompatibility_date = "2026-01-01"\n\n[build]\ncommand = "cargo install -q worker-build && worker-build --release"\n`,
        "src/lib.rs": `use worker::*;\n\n#[event(fetch)]\nasync fn fetch(_req: Request, _env: Env, _ctx: Context) -> Result<Response> {\n    Response::ok("${name} edge worker ok")\n}\n`,
      },
    },
  };
}

export function scaffold(templateName, projectName, baseDir) {
  const templates = buildTemplates(projectName);
  const tpl = templates[templateName];
  if (!tpl) throw new Error(`Unknown template "${templateName}". Available: ${Object.keys(templates).join(", ")}`);
  const outDir = path.resolve(baseDir || process.cwd(), safeCrateName(projectName));
  if (fs.existsSync(outDir) && fs.readdirSync(outDir).length > 0) {
    throw new Error(`Target directory already exists and is non-empty: ${outDir}`);
  }
  fs.mkdirSync(outDir, { recursive: true });
  const written = [];
  for (const [rel, content] of Object.entries(tpl.files)) {
    const dest = path.join(outDir, rel);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, content, "utf8");
    written.push(rel);
  }
  return { template: templateName, outDir, files: written };
}

function runSelfTest() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "super-rust-scaffold-"));
  try {
    const tpls = Object.keys(buildTemplates("demo"));
    for (const t of tpls) {
      const res = scaffold(t, `demo-${t}`, tmp);
      if (res.files.length < 4) throw new Error(`Template ${t} emitted too few files`);
    }
    console.log(`Scaffolder self-test passed: ${tpls.length} templates verified (${tpls.join(", ")}).`);
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

const isEntry = process.argv[1] && path.resolve(process.argv[1]) === path.resolve(new URL(import.meta.url).pathname);
if (isEntry) {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage: super-rust-scaffold <template> <name> [--dir <parent>] | --list | --self-test");
    process.exit(0);
  }
  if (args.includes("--self-test")) {
    runSelfTest();
    process.exit(0);
  }
  if (args.includes("--list") || args.length === 0) {
    const tpls = buildTemplates("my-app");
    console.log("Available super-rust templates:");
    for (const [k, v] of Object.entries(tpls)) console.log(`  - ${k.padEnd(14)} ${v.desc}`);
    process.exit(0);
  }
  let dir = process.cwd();
  const dirIdx = args.indexOf("--dir");
  if (dirIdx !== -1) dir = args[dirIdx + 1] || dir;
  const positional = args.filter((a, i) => !a.startsWith("-") && i !== dirIdx + 1);
  const [templateName, projectName] = positional;
  if (!templateName || !projectName) {
    console.error("Usage: super-rust-scaffold <template> <name> [--dir <parent>]");
    process.exit(1);
  }
  const res = scaffold(templateName, projectName, dir);
  console.log(`Scaffolded ${res.template} -> ${res.outDir} (${res.files.length} files)`);
}
