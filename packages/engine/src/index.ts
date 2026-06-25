/**
 * @voltline/engine
 *
 * The simulation engine: a thin, typed TypeScript surface over Ngspice
 * compiled to WebAssembly. Nothing here runs a real simulation yet — the WASM
 * module is the core engineering work still to come (see build/build-wasm.sh
 * and the TODO seams in session.ts / ngspice.worker.ts).
 *
 * Why this package exists before the WASM does: pinning the *interface* now
 * lets the editor and web app be built against a stable contract, so wiring in
 * the real engine later is a drop-in rather than a redesign.
 */

export * from "./session.js";
export * from "./netlist.js";
export type { EngineRequest, EngineResponse } from "./ngspice.worker.js";
