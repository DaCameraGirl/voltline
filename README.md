<p align="center">
  <img src="docs/readme-banner.svg" alt="Voltline — Browser SPICE you can share with a link — Ngspice-WASM circuit simulation in the tab." width="720" />
</p>

<p align="center">
  <strong>Browser SPICE you can share with a link — Ngspice-WASM circuit simulation in the tab.</strong>
</p>

<p align="center">
  <a href="https://github.com/DaCameraGirl/voltline"><img src="https://img.shields.io/badge/Code-GitHub-58a6ff?style=for-the-badge&logo=github&logoColor=white" alt="Source code" /></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/simulation-browser-ffb800?style=flat-square" alt="simulation-browser" />
  <img src="https://img.shields.io/badge/stack-TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="stack-TypeScript" />
</p>

### Languages

<p align="center">
  <img src="https://img.shields.io/badge/TypeScript-95%25-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/HTML-2%25-E34F26?style=flat-square&logo=html5&logoColor=white" alt="HTML" />
</p>

### Stack

<p align="center">
  <img src="https://img.shields.io/badge/Ngspice-WASM-ffb800?style=flat-square" alt="Ngspice-WASM" />
  <img src="https://img.shields.io/badge/Shareable-links-58a6ff?style=flat-square" alt="Shareable-links" />
</p>

<p align="center">
  Built by <strong>Angela Hudson</strong> · <a href="https://github.com/DaCameraGirl">DaCameraGirl</a>
</p>
<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=What%20this%20is%20(and%20isn't)&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="What this is (and isn't)" /></p>


**Voltline is a production scaffold for a browser-based SPICE simulation SaaS.** The idea: circuit simulation that runs *client-side* in WebAssembly so it's instant and costs nothing per run, with a cloud layer you pay for — save, version history, shareable links, and team component libraries.

This repository is the **real skeleton you build into**, not a demo:

- ✅ The monorepo, package boundaries, type contracts, build/CI/deploy plumbing, and UI shells are real and wired together.
- 🚧 **Ngspice is not integrated yet.** Compiling Ngspice to WASM and bridging `libngspice` into a Web Worker is the core engineering work still ahead. Every place that depends on it is a clearly marked `TODO` seam that throws an explicit "not implemented" error — nothing fakes a simulation result or ships a hardcoded demo circuit dressed up as a feature.

If you're evaluating this: treat the simulator as **planned**, the architecture as **decided**, and the scaffolding as **done**.

<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=Why%20Ngspice%2C%20and%20why%20client-side&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="Why Ngspice, and why client-side" /></p>


| Decision | Reason |
|----------|--------|
| **Ngspice** as the engine | Open-licensed, ships as embeddable `libngspice`, and compiles to WASM — so the actual simulator can run in the user's tab with no per-seat license. |
| **Run in the browser (WASM)** | Hosting cost scales with *storage*, not *compute*. A user simulating 500×/day costs the same as one simulating once. |
| **Store the recipe, not the results** | We persist the schematic + netlist and re-run to get waveforms; we never store megabytes of voltage-vs-time data. |
| **Web Worker boundary from day one** | SPICE blocks. Keeping the engine off the UI thread is a one-line setup now and a painful refactor later. |
| **Apache-2.0 engine + editor, proprietary API** | The free bait (engine, editor) is openly licensed and shareable; the paid layer (`apps/api`) is source-available but not licensed for commercial hosting. |

<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=Repo%20vs.%20live&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="Repo vs. live" /></p>


| Surface | Where | Status |
|---------|-------|--------|
| Source | this repo · `DaCameraGirl/voltline` | scaffold |
| Free editor (static) | GitHub Pages *(planned)* | not deployed |
| API + cloud layer | Render single-origin via `render.yaml` *(planned)* | not deployed |

<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=Monorepo%20layout&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="Monorepo layout" /></p>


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

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=Getting%20started&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="Getting started" /></p>


```bash
corepack enable          # provides pnpm
pnpm install
pnpm typecheck           # tsc --build across the workspace
pnpm dev:web             # Vite dev server for the React shell
pnpm dev:api             # Fastify API (GET /healthz returns ok)
```

The editor loads and renders an **empty canvas** with its panels — that's intentional. Drawing tools and simulation arrive with the engine work below.

<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=The%20road%20from%20scaffold%20to%20product&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="The road from scaffold to product" /></p>


The seams are already in the code; this is the order they get filled:

1. **Net extraction** — `packages/engine/src/netlist.ts:schematicToNetlist`. Pure TypeScript, unit-testable without WASM. Good first PR.
2. **Ngspice → WASM** — `packages/engine/build/build-wasm.sh`. Vendor Ngspice as a pinned submodule, build `libngspice` with Emscripten. The hard part.
3. **Worker bridge** — `packages/engine/src/ngspice.worker.ts`. Wire `ngSpice_Init` callbacks to `postMessage`; assemble `SimResult`.
4. **Canvas interactivity** — `packages/editor/src/schematic/SchematicCanvas.tsx`. Place/move/delete a component, draw a wire.
5. **Data layer** — `apps/api/src/db` + flip the route placeholders from 501 to real handlers.
6. **Auth, sharing, billing** — the paid layer.

<img src="docs/assets/divider.svg" width="100%" alt="" />

<p align="center"><img src="docs/readme-divider.svg" width="720" alt="" /></p>
<p align="center"><img src="https://capsule-render.vercel.app/api?type=waving&color=0:070b14,100:12102a&height=50&section=header&text=Licensing&fontSize=22&fontColor=e6edf3&animation=twinkling" width="720" alt="Licensing" /></p>


- `packages/**` and the repository root: **Apache-2.0** (`LICENSE`).
- `apps/api/**`: **proprietary, source-available** (`apps/api/LICENSE`) — readable and self-hostable for evaluation, **not** licensed to run as a commercial service.
- Bundled Ngspice (planned, vendored): under its own BSD/GPL mix (`NOTICE`).

<p align="center"><sub>⚡ Voltline · a DaCameraGirl project</sub></p>