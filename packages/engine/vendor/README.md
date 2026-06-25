# vendor/

Third-party source vendored for the WASM build.

## ngspice (planned)

Add the Ngspice source here as a **pinned git submodule**, not a copy:

```bash
git submodule add https://git.code.sf.net/p/ngspice/ngspice packages/engine/vendor/ngspice
cd packages/engine/vendor/ngspice && git checkout <known-good-tag>
```

Pin a specific released tag — never track a moving branch — so the WASM build
is reproducible. The Emscripten build that consumes this lives in
`../build/build-wasm.sh`.

Ngspice is distributed under a mix of the BSD and GPL licenses; that license
applies to this component (see the repository-root `NOTICE`).
