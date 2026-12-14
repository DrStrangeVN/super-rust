# microsoft-rust — Guideline Index

Upstream: https://github.com/microsoft/rust-guidelines.git

Read **only** the specific guideline file needed for the current Rust task.

## ai

| Guide | File | Title |
|---|---|---|
| `M-DESIGN-FOR-AI` | [guidelines/ai/M-DESIGN-FOR-AI.md](guidelines/ai/M-DESIGN-FOR-AI.md) | M-DESIGN-FOR-AI |
| `M-NO-META-DESIGN-DOCUMENTATION` | [guidelines/ai/M-NO-META-DESIGN-DOCUMENTATION.md](guidelines/ai/M-NO-META-DESIGN-DOCUMENTATION.md) | M-NO-META-DESIGN-DOCUMENTATION |
| `M-RUST-SHAPED` | [guidelines/ai/M-RUST-SHAPED.md](guidelines/ai/M-RUST-SHAPED.md) | M-RUST-SHAPED |
| `M-SINGLE-ITEM-PATH` | [guidelines/ai/M-SINGLE-ITEM-PATH.md](guidelines/ai/M-SINGLE-ITEM-PATH.md) | M-SINGLE-ITEM-PATH |
| `M-TAUTOLOGICAL-TESTS` | [guidelines/ai/M-TAUTOLOGICAL-TESTS.md](guidelines/ai/M-TAUTOLOGICAL-TESTS.md) | M-TAUTOLOGICAL-TESTS |
| `README` | [guidelines/ai/README.md](guidelines/ai/README.md) | AI Guidelines |

## apps

| Guide | File | Title |
|---|---|---|
| `M-APP-ERROR` | [guidelines/apps/M-APP-ERROR.md](guidelines/apps/M-APP-ERROR.md) | M-APP-ERROR |
| `M-MIMALLOC-APPS` | [guidelines/apps/M-MIMALLOC-APPS.md](guidelines/apps/M-MIMALLOC-APPS.md) | M-MIMALLOC-APPS |
| `M-TARGET-CPU` | [guidelines/apps/M-TARGET-CPU.md](guidelines/apps/M-TARGET-CPU.md) | Add other platforms here based on needs ... |
| `README` | [guidelines/apps/README.md](guidelines/apps/README.md) | Application Guidelines |

## checklist

| Guide | File | Title |
|---|---|---|
| `README` | [guidelines/checklist/README.md](guidelines/checklist/README.md) | Checklist |

## correctness

| Guide | File | Title |
|---|---|---|
| `M-PANIC-CONTINUATION` | [guidelines/correctness/M-PANIC-CONTINUATION.md](guidelines/correctness/M-PANIC-CONTINUATION.md) | M-PANIC-CONTINUATION |
| `M-PANIC-IS-STOP` | [guidelines/correctness/M-PANIC-IS-STOP.md](guidelines/correctness/M-PANIC-IS-STOP.md) | M-PANIC-IS-STOP |
| `M-PANIC-MESSAGE` | [guidelines/correctness/M-PANIC-MESSAGE.md](guidelines/correctness/M-PANIC-MESSAGE.md) | M-PANIC-MESSAGE |
| `M-PANIC-ON-BUG` | [guidelines/correctness/M-PANIC-ON-BUG.md](guidelines/correctness/M-PANIC-ON-BUG.md) | M-PANIC-ON-BUG |
| `M-UNSAFE-IMPLIES-UB` | [guidelines/correctness/M-UNSAFE-IMPLIES-UB.md](guidelines/correctness/M-UNSAFE-IMPLIES-UB.md) | M-UNSAFE-IMPLIES-UB |
| `M-UNSAFE` | [guidelines/correctness/M-UNSAFE.md](guidelines/correctness/M-UNSAFE.md) | M-UNSAFE |
| `M-UNSOUND` | [guidelines/correctness/M-UNSOUND.md](guidelines/correctness/M-UNSOUND.md) | M-UNSOUND |
| `README` | [guidelines/correctness/README.md](guidelines/correctness/README.md) | Correctness Guidelines |

## docs

| Guide | File | Title |
|---|---|---|
| `M-CANONICAL-DOCS` | [guidelines/docs/M-CANONICAL-DOCS.md](guidelines/docs/M-CANONICAL-DOCS.md) | M-CANONICAL-DOCS |
| `M-DOC-INLINE` | [guidelines/docs/M-DOC-INLINE.md](guidelines/docs/M-DOC-INLINE.md) | pub(crate) mod foo { pub struct Foo; } |
| `M-FIRST-DOC-SENTENCE` | [guidelines/docs/M-FIRST-DOC-SENTENCE.md](guidelines/docs/M-FIRST-DOC-SENTENCE.md) | M-FIRST-DOC-SENTENCE |
| `M-MODULE-DOCS` | [guidelines/docs/M-MODULE-DOCS.md](guidelines/docs/M-MODULE-DOCS.md) | M-MODULE-DOCS |
| `README` | [guidelines/docs/README.md](guidelines/docs/README.md) | Documentation |

## ffi

| Guide | File | Title |
|---|---|---|
| `M-FFI-NAMING` | [guidelines/ffi/M-FFI-NAMING.md](guidelines/ffi/M-FFI-NAMING.md) | M-FFI-NAMING |
| `M-FFI-TRANSLATES` | [guidelines/ffi/M-FFI-TRANSLATES.md](guidelines/ffi/M-FFI-TRANSLATES.md) | M-FFI-TRANSLATES |
| `M-ISOLATE-DLL-STATE` | [guidelines/ffi/M-ISOLATE-DLL-STATE.md](guidelines/ffi/M-ISOLATE-DLL-STATE.md) | M-ISOLATE-DLL-STATE |
| `README` | [guidelines/ffi/README.md](guidelines/ffi/README.md) | FFI Guidelines |

## guidelines

| Guide | File | Title |
|---|---|---|
| `README` | [guidelines/README.md](guidelines/README.md) | About |

## libs

| Guide | File | Title |
|---|---|---|
| `M-FEATURES-ADDITIVE` | [guidelines/libs/building/M-FEATURES-ADDITIVE.md](guidelines/libs/building/M-FEATURES-ADDITIVE.md) | M-FEATURES-ADDITIVE |
| `M-OOBE` | [guidelines/libs/building/M-OOBE.md](guidelines/libs/building/M-OOBE.md) | M-OOBE |
| `M-SYS-CRATES` | [guidelines/libs/building/M-SYS-CRATES.md](guidelines/libs/building/M-SYS-CRATES.md) | M-SYS-CRATES |
| `README` | [guidelines/libs/building/README.md](guidelines/libs/building/README.md) | Libraries / Building Guidelines |
| `M-DONT-LEAK-TYPES` | [guidelines/libs/interop/M-DONT-LEAK-TYPES.md](guidelines/libs/interop/M-DONT-LEAK-TYPES.md) | M-DONT-LEAK-TYPES |
| `M-ESCAPE-HATCHES` | [guidelines/libs/interop/M-ESCAPE-HATCHES.md](guidelines/libs/interop/M-ESCAPE-HATCHES.md) | type HNATIVE = *const u8; |
| `M-FOREIGN-REEXPORTS` | [guidelines/libs/interop/M-FOREIGN-REEXPORTS.md](guidelines/libs/interop/M-FOREIGN-REEXPORTS.md) | M-FOREIGN-REEXPORTS |
| `M-IMPL-ASREF` | [guidelines/libs/interop/M-IMPL-ASREF.md](guidelines/libs/interop/M-IMPL-ASREF.md) | use std::path::Path; |
| `M-IMPL-IO` | [guidelines/libs/interop/M-IMPL-IO.md](guidelines/libs/interop/M-IMPL-IO.md) | M-IMPL-IO |
| `M-IMPL-RANGEBOUNDS` | [guidelines/libs/interop/M-IMPL-RANGEBOUNDS.md](guidelines/libs/interop/M-IMPL-RANGEBOUNDS.md) | use std::ops::{RangeBounds, Range}; |
| `M-TYPES-SEND` | [guidelines/libs/interop/M-TYPES-SEND.md](guidelines/libs/interop/M-TYPES-SEND.md) | use std::future::Future; |
| `README` | [guidelines/libs/interop/README.md](guidelines/libs/interop/README.md) | Libraries / Interoperability Guidelines |
| `README` | [guidelines/libs/README.md](guidelines/libs/README.md) | Library Guidelines |
| `M-AVOID-STATICS` | [guidelines/libs/resilience/M-AVOID-STATICS.md](guidelines/libs/resilience/M-AVOID-STATICS.md) | use std::sync::atomic::AtomicUsize; |
| `M-BUILD-RESULT` | [guidelines/libs/resilience/M-BUILD-RESULT.md](guidelines/libs/resilience/M-BUILD-RESULT.md) | M-BUILD-RESULT |
| `M-INTEGRATION-TESTS` | [guidelines/libs/resilience/M-INTEGRATION-TESTS.md](guidelines/libs/resilience/M-INTEGRATION-TESTS.md) | M-INTEGRATION-TESTS |
| `M-LOG-NOT-PRINT` | [guidelines/libs/resilience/M-LOG-NOT-PRINT.md](guidelines/libs/resilience/M-LOG-NOT-PRINT.md) | M-LOG-NOT-PRINT |
| `M-MOCKABLE-SYSCALLS` | [guidelines/libs/resilience/M-MOCKABLE-SYSCALLS.md](guidelines/libs/resilience/M-MOCKABLE-SYSCALLS.md) | M-MOCKABLE-SYSCALLS |
| `M-NO-GLOB-REEXPORTS` | [guidelines/libs/resilience/M-NO-GLOB-REEXPORTS.md](guidelines/libs/resilience/M-NO-GLOB-REEXPORTS.md) | M-NO-GLOB-REEXPORTS |
| `M-STRONG-TYPES-GUARD` | [guidelines/libs/resilience/M-STRONG-TYPES-GUARD.md](guidelines/libs/resilience/M-STRONG-TYPES-GUARD.md) | M-STRONG-TYPES-GUARD |
| `M-STRONG-TYPES` | [guidelines/libs/resilience/M-STRONG-TYPES.md](guidelines/libs/resilience/M-STRONG-TYPES.md) | M-STRONG-TYPES |
| `M-TEST-UTIL` | [guidelines/libs/resilience/M-TEST-UTIL.md](guidelines/libs/resilience/M-TEST-UTIL.md) | M-TEST-UTIL |
| `README` | [guidelines/libs/resilience/README.md](guidelines/libs/resilience/README.md) | Libraries / Resilience Guidelines |
| `M-ASYNC-FN` | [guidelines/libs/ux/M-ASYNC-FN.md](guidelines/libs/ux/M-ASYNC-FN.md) | M-ASYNC-FN |
| `M-AVOID-WRAPPERS` | [guidelines/libs/ux/M-AVOID-WRAPPERS.md](guidelines/libs/ux/M-AVOID-WRAPPERS.md) | M-AVOID-WRAPPERS |
| `M-BALANCED-MODULES` | [guidelines/libs/ux/M-BALANCED-MODULES.md](guidelines/libs/ux/M-BALANCED-MODULES.md) | M-BALANCED-MODULES |
| `M-COLLECTION-TRAITS` | [guidelines/libs/ux/M-COLLECTION-TRAITS.md](guidelines/libs/ux/M-COLLECTION-TRAITS.md) | M-COLLECTION-TRAITS |
| `M-DI-HIERARCHY` | [guidelines/libs/ux/M-DI-HIERARCHY.md](guidelines/libs/ux/M-DI-HIERARCHY.md) | use std::sync::Arc; |
| `M-ERRORS-CANONICAL-STRUCTS` | [guidelines/libs/ux/M-ERRORS-CANONICAL-STRUCTS.md](guidelines/libs/ux/M-ERRORS-CANONICAL-STRUCTS.md) | use std::backtrace::Backtrace; |
| `M-ESSENTIAL-FN-INHERENT` | [guidelines/libs/ux/M-ESSENTIAL-FN-INHERENT.md](guidelines/libs/ux/M-ESSENTIAL-FN-INHERENT.md) | trait Download { |
| `M-FROM-ERROR` | [guidelines/libs/ux/M-FROM-ERROR.md](guidelines/libs/ux/M-FROM-ERROR.md) | M-FROM-ERROR |
| `M-INIT-BUILDER` | [guidelines/libs/ux/M-INIT-BUILDER.md](guidelines/libs/ux/M-INIT-BUILDER.md) | struct A; |
| `M-INIT-CASCADED` | [guidelines/libs/ux/M-INIT-CASCADED.md](guidelines/libs/ux/M-INIT-CASCADED.md) | struct Deposit; |
| `M-NO-PRELUDE` | [guidelines/libs/ux/M-NO-PRELUDE.md](guidelines/libs/ux/M-NO-PRELUDE.md) | M-NO-PRELUDE |
| `M-PARAMETER-CONSISTENCY` | [guidelines/libs/ux/M-PARAMETER-CONSISTENCY.md](guidelines/libs/ux/M-PARAMETER-CONSISTENCY.md) | M-PARAMETER-CONSISTENCY |
| `M-SERVICES-CLONE` | [guidelines/libs/ux/M-SERVICES-CLONE.md](guidelines/libs/ux/M-SERVICES-CLONE.md) | M-SERVICES-CLONE |
| `M-SIMPLE-ABSTRACTIONS` | [guidelines/libs/ux/M-SIMPLE-ABSTRACTIONS.md](guidelines/libs/ux/M-SIMPLE-ABSTRACTIONS.md) | M-SIMPLE-ABSTRACTIONS |
| `README` | [guidelines/libs/ux/README.md](guidelines/libs/ux/README.md) | Libraries / UX Guidelines |

## macros

| Guide | File | Title |
|---|---|---|
| `M-EXAMPLE-OVER-PROC` | [guidelines/macros/M-EXAMPLE-OVER-PROC.md](guidelines/macros/M-EXAMPLE-OVER-PROC.md) | M-EXAMPLE-OVER-PROC |
| `M-MACRO-HELPERS` | [guidelines/macros/M-MACRO-HELPERS.md](guidelines/macros/M-MACRO-HELPERS.md) | M-MACRO-HELPERS |
| `M-MACRO-LAST-RESORT` | [guidelines/macros/M-MACRO-LAST-RESORT.md](guidelines/macros/M-MACRO-LAST-RESORT.md) | M-MACRO-LAST-RESORT |
| `M-MACRO-MAIN-CRATE` | [guidelines/macros/M-MACRO-MAIN-CRATE.md](guidelines/macros/M-MACRO-MAIN-CRATE.md) | M-MACRO-MAIN-CRATE |
| `M-MACRO-VERSION-PIN` | [guidelines/macros/M-MACRO-VERSION-PIN.md](guidelines/macros/M-MACRO-VERSION-PIN.md) | foo/Cargo.toml |
| `M-MACROS-DONT-LIE` | [guidelines/macros/M-MACROS-DONT-LIE.md](guidelines/macros/M-MACROS-DONT-LIE.md) | M-MACROS-DONT-LIE |
| `M-PROC-IMPL` | [guidelines/macros/M-PROC-IMPL.md](guidelines/macros/M-PROC-IMPL.md) | M-PROC-IMPL |
| `M-PROC-IMPLIED-ITEMS` | [guidelines/macros/M-PROC-IMPLIED-ITEMS.md](guidelines/macros/M-PROC-IMPLIED-ITEMS.md) | M-PROC-IMPLIED-ITEMS |
| `README` | [guidelines/macros/README.md](guidelines/macros/README.md) | Macros Guidelines |

## performance

| Guide | File | Title |
|---|---|---|
| `M-ASYNC-STACK-SIZE` | [guidelines/performance/M-ASYNC-STACK-SIZE.md](guidelines/performance/M-ASYNC-STACK-SIZE.md) | M-ASYNC-STACK-SIZE |
| `M-AVOID-INDIRECTION` | [guidelines/performance/M-AVOID-INDIRECTION.md](guidelines/performance/M-AVOID-INDIRECTION.md) | M-AVOID-INDIRECTION |
| `M-BOX-DST` | [guidelines/performance/M-BOX-DST.md](guidelines/performance/M-BOX-DST.md) | M-BOX-DST |
| `M-FAST-HASHER` | [guidelines/performance/M-FAST-HASHER.md](guidelines/performance/M-FAST-HASHER.md) | M-FAST-HASHER |
| `M-HOTPATH` | [guidelines/performance/M-HOTPATH.md](guidelines/performance/M-HOTPATH.md) | M-HOTPATH |
| `M-INITIAL-CAPACITY` | [guidelines/performance/M-INITIAL-CAPACITY.md](guidelines/performance/M-INITIAL-CAPACITY.md) | M-INITIAL-CAPACITY |
| `M-LOG-OVERHEAD` | [guidelines/performance/M-LOG-OVERHEAD.md](guidelines/performance/M-LOG-OVERHEAD.md) | M-LOG-OVERHEAD |
| `M-MEM-REUSE` | [guidelines/performance/M-MEM-REUSE.md](guidelines/performance/M-MEM-REUSE.md) | M-MEM-REUSE |
| `M-SHRINK-TO-FIT` | [guidelines/performance/M-SHRINK-TO-FIT.md](guidelines/performance/M-SHRINK-TO-FIT.md) | M-SHRINK-TO-FIT |
| `M-THROUGHPUT` | [guidelines/performance/M-THROUGHPUT.md](guidelines/performance/M-THROUGHPUT.md) | M-THROUGHPUT |
| `M-YIELD-POINTS` | [guidelines/performance/M-YIELD-POINTS.md](guidelines/performance/M-YIELD-POINTS.md) | M-YIELD-POINTS |
| `README` | [guidelines/performance/README.md](guidelines/performance/README.md) | Performance Guidelines |

## project

| Guide | File | Title |
|---|---|---|
| `M-CARGO-WORKSPACE` | [guidelines/project/M-CARGO-WORKSPACE.md](guidelines/project/M-CARGO-WORKSPACE.md) | M-CARGO-WORKSPACE |
| `M-CRATES-FLAT-FOLDER` | [guidelines/project/M-CRATES-FLAT-FOLDER.md](guidelines/project/M-CRATES-FLAT-FOLDER.md) | Ideal for most workspaces |
| `M-CRATES-IN-WORKSPACE` | [guidelines/project/M-CRATES-IN-WORKSPACE.md](guidelines/project/M-CRATES-IN-WORKSPACE.md) | Bad, crate links its sibling directly |
| `M-LATEST-EDITION` | [guidelines/project/M-LATEST-EDITION.md](guidelines/project/M-LATEST-EDITION.md) | M-LATEST-EDITION |
| `M-MSRV` | [guidelines/project/M-MSRV.md](guidelines/project/M-MSRV.md) | M-MSRV |
| `README` | [guidelines/project/README.md](guidelines/project/README.md) | Project Guidelines |

## safety

| Guide | File | Title |
|---|---|---|
| `README` | [guidelines/safety/README.md](guidelines/safety/README.md) | Safety |

## universal

| Guide | File | Title |
|---|---|---|
| `M-DOCUMENTED-MAGIC` | [guidelines/universal/M-DOCUMENTED-MAGIC.md](guidelines/universal/M-DOCUMENTED-MAGIC.md) | M-DOCUMENTED-MAGIC |
| `M-LINT-OVERRIDE-EXPECT` | [guidelines/universal/M-LINT-OVERRIDE-EXPECT.md](guidelines/universal/M-LINT-OVERRIDE-EXPECT.md) | M-LINT-OVERRIDE-EXPECT |
| `M-LOG-STRUCTURED` | [guidelines/universal/M-LOG-STRUCTURED.md](guidelines/universal/M-LOG-STRUCTURED.md) | M-LOG-STRUCTURED |
| `M-PUBLIC-DEBUG` | [guidelines/universal/M-PUBLIC-DEBUG.md](guidelines/universal/M-PUBLIC-DEBUG.md) | M-PUBLIC-DEBUG |
| `M-PUBLIC-DISPLAY` | [guidelines/universal/M-PUBLIC-DISPLAY.md](guidelines/universal/M-PUBLIC-DISPLAY.md) | M-PUBLIC-DISPLAY |
| `M-REGULAR-FN` | [guidelines/universal/M-REGULAR-FN.md](guidelines/universal/M-REGULAR-FN.md) | M-REGULAR-FN |
| `M-SHORT-NAMES` | [guidelines/universal/M-SHORT-NAMES.md](guidelines/universal/M-SHORT-NAMES.md) | M-SHORT-NAMES |
| `M-SMALLER-CRATES` | [guidelines/universal/M-SMALLER-CRATES.md](guidelines/universal/M-SMALLER-CRATES.md) | M-SMALLER-CRATES |
| `M-STATIC-VERIFICATION` | [guidelines/universal/M-STATIC-VERIFICATION.md](guidelines/universal/M-STATIC-VERIFICATION.md) | nursery = { level = "warn", priority = -1 } # optional, might cause more false positives |
| `M-UPSTREAM-GUIDELINES` | [guidelines/universal/M-UPSTREAM-GUIDELINES.md](guidelines/universal/M-UPSTREAM-GUIDELINES.md) | M-UPSTREAM-GUIDELINES |
| `M-WEASEL-WORDS` | [guidelines/universal/M-WEASEL-WORDS.md](guidelines/universal/M-WEASEL-WORDS.md) | M-WEASEL-WORDS |
| `README` | [guidelines/universal/README.md](guidelines/universal/README.md) | Universal Guidelines |
