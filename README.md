<p align="center">
  <img src="docs/assets/hero.svg" alt="Voltline" width="100%" />
</p>

<p align="center">
  <img src="docs/assets/langbar.svg" alt="Languages" width="100%" />
</p>

<p align="center">
  <a href="../../actions/workflows/ci.yml"><img src="https://img.shields.io/badge/CI-pnpm%20·%20lint%20·%20typecheck%20·%20build-1c2c3d?style=flat-square" alt="CI" /></a>
  <img src="https://img.shields.io/badge/status-production%20scaffold-ffb000?style=flat-square" alt="status" />
  <img src="https://img.shields.io/badge/engine-Ngspice%20WASM%20(planned)-132033?style=flat-square" alt="engine" />
  <img src="https://img.shields.io/badge/license-Apache--2.0%20+%20proprietary%20api-1c2c3d?style=flat-square" alt="license" />
</p>

<img src="docs/assets/divider.svg" width="100%" alt="" />

## What this is (and isn't)

**Voltline is a production scaffold for a browser-based SPICE simulation SaaS.** The idea: circuit simulation that runs *client-side* in WebAssembly so it's instant and costs nothing per run, with a cloud layer you pay for — save, version history, shareable links, and team component libraries.

This repository is the **real skeleton you build into**, not a demo:

- ✅ The monorepo, package boundaries, type contracts, build/CI/deploy plumbing, and UI shells are real and wired together.
- 🚧 **Ngspice is not integrated yet.** Compiling Ngspice to WASM and bridging `libngspice` into a Web Worker is the core engineering work still ahead. Every place that depends on it is a clearly marked `TODO` seam that throws an explicit "not implemented" error — nothing fakes a simulation result or ships a hardcoded demo circuit dressed up as a feature.

If you're evaluating this: treat the simulator as **planned**, the architecture as **decided**, and the scaffolding as **done**.

<img src="docs/assets/divider.svg" width="100%" alt="" />

## Why Ngspice, and why client-side

| Decision | Reason |
|----------|--------|
| **Ngspice** as the engine | Open-licensed, ships as embeddable `libngspice`, and compiles to WASM — so the actual simulator can run in the user's tab with no per-seat license. |
| **Run in the browser (WASM)** | Hosting cost scales with *storage*, not *compute*. A user simulating 500×/day costs the same as one simulating once. |
| **Store the recipe, not the results** | We persist the schematic + netlist and re-run to get waveforms; we never store megabytes of voltage-vs-time data. |
| **Web Worker boundary from day one** | SPICE blocks. Keeping the engine off the UI thread is a one-line setup now and a painful refactor later. |
| **Apache-2.0 engine + editor, proprietary API** | The free bait (engine, editor) is openly licensed and shareable; the paid layer (`apps/api`) is source-available but not licensed for commercial hosting. |

<img src="docs/assets/divider.svg" width="100%" alt="" />

## Repo vs. live

| Surface | Where | Status |
|---------|-------|--------|
| Source | this repo · `DaCameraGirl/voltline` | scaffold |
| Free editor (static) | GitHub Pages *(planned)* | not deployed |
| API + cloud layer | Render single-origin via `render.yaml` *(planned)* | not deployed |

<img src="docs/assets/divider.svg" width="100%" alt="" />

## Monorepo layout

```
voltline/
├─ apps/
│  ├─ web/        Vite + React shell — Dashboard, Editor, Project, Share routes
│  └─ api/        Fastify + TS — /healthz live; projects/shares/teams/billing are 501 placeholders
├─ packages/
│  ├─ engine/     Typed Session + Web Worker boundary for the (planned) Ngspice WASM module
│  ├─ editor/     React schematic canvas + netlist & results panels (shells)
│  └─ shared/     Zod schemas + types crossing the client/server line
├─ pnpm-workspace.yaml
├─ package.json   root scripts: dev, build, typecheck, lint, test
├─ render.yaml    web + api single-origin deploy + Postgres
├─ README.md
└─ .github/workflows/ci.yml   pnpm · lint · typecheck · build · test (+ cached WASM job)
```

<img src="docs/assets/divider.svg" width="100%" alt="" />

## Getting started

```bash
corepack enable          # provides pnpm
pnpm install
pnpm typecheck           # tsc --build across the workspace
pnpm dev:web             # Vite dev server for the React shell
pnpm dev:api             # Fastify API (GET /healthz returns ok)
```

The editor loads and renders an **empty canvas** with its panels — that's intentional. Drawing tools and simulation arrive with the engine work below.

<img src="docs/assets/divider.svg" width="100%" alt="" />

## The road from scaffold to product

The seams are already in the code; this is the order they get filled:

1. **Net extraction** — `packages/engine/src/netlist.ts:schematicToNetlist`. Pure TypeScript, unit-testable without WASM. Good first PR.
2. **Ngspice → WASM** — `packages/engine/build/build-wasm.sh`. Vendor Ngspice as a pinned submodule, build `libngspice` with Emscripten. The hard part.
3. **Worker bridge** — `packages/engine/src/ngspice.worker.ts`. Wire `ngSpice_Init` callbacks to `postMessage`; assemble `SimResult`.
4. **Canvas interactivity** — `packages/editor/src/schematic/SchematicCanvas.tsx`. Place/move/delete a component, draw a wire.
5. **Data layer** — `apps/api/src/db` + flip the route placeholders from 501 to real handlers.
6. **Auth, sharing, billing** — the paid layer.

<img src="docs/assets/divider.svg" width="100%" alt="" />

## Licensing

- `packages/**` and the repository root: **Apache-2.0** (`LICENSE`).
- `apps/api/**`: **proprietary, source-available** (`apps/api/LICENSE`) — readable and self-hostable for evaluation, **not** licensed to run as a commercial service.
- Bundled Ngspice (planned, vendored): under its own BSD/GPL mix (`NOTICE`).

<p align="center"><sub>⚡ Voltline · a DaCameraGirl project</sub></p>
