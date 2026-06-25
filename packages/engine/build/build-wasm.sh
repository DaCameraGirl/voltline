#!/usr/bin/env bash
#
# Build Ngspice as a WebAssembly module via Emscripten.
#
# This is the core engineering work of the whole project and is NOT done yet.
# The script documents the intended pipeline so it can be filled in
# incrementally. It deliberately exits non-zero until implemented, so CI's
# engine-wasm job clearly reports "not built" rather than silently passing.
#
# Prerequisites (installed in CI via the emsdk cache):
#   - emsdk (Emscripten) on PATH: emcc, emconfigure, emmake
#   - the ngspice source vendored at packages/engine/vendor/ngspice
#     (add as a pinned git submodule; do NOT track a moving branch)
#
# Intended steps:
#   1. emconfigure ./configure on vendored ngspice with --with-ngshared so it
#      builds libngspice (the shared/embeddable variant, not the CLI).
#   2. emmake make to produce LLVM bitcode / object files.
#   3. emcc link libngspice into ngspice.wasm + ngspice.js glue, exporting the
#      ngSpice_Init / ngSpice_Circ / ngSpice_Command / ngGet_Vec_Info symbols
#      via EXPORTED_FUNCTIONS, with MODULARIZE=1 and ENVIRONMENT=worker.
#   4. Emit artifacts to packages/engine/src/wasm/ (gitignored).
#
# Known hard parts: ngspice's build system assumes a real OS. Expect to stub or
# satisfy filesystem and time calls, and to pin a known-good ngspice release
# rather than chasing latest.

set -euo pipefail

echo "build-wasm: Ngspice -> WASM pipeline is not implemented yet."
echo "build-wasm: see comments in this script for the intended emcc steps."
echo "build-wasm: vendor ngspice at packages/engine/vendor/ngspice (git submodule) to begin."
exit 1
