/**
 * Web Worker host for the Ngspice WASM module.
 *
 * This runs OFF the main thread. It owns the WASM instance and translates
 * between Voltline's typed messages and libngspice's C API. None of the WASM
 * glue exists yet — the seams below mark exactly where it plugs in.
 *
 * libngspice integration notes (for the future implementer):
 *   - The Emscripten build (build/build-wasm.sh) emits ngspice.wasm + a JS glue
 *     module under src/wasm/ (gitignored). Load it here with dynamic import.
 *   - ngSpice_Init() takes C callbacks. The important ones to bridge to
 *     postMessage are SendChar (log lines), SendStat (progress), and the
 *     vector/data hooks used to read results after a run completes.
 *   - Decks are fed via ngSpice_Circ(string[]) then executed with
 *     ngSpice_Command("run"). Results are pulled with ngGet_Vec_Info per plot.
 */

import type { SimRequest } from "@voltline/shared";
import type { SimResult } from "./session.js";

/** Messages the Session sends into the worker. */
export type EngineRequest =
  | { type: "init" }
  | { type: "run"; request: SimRequest };

/** Messages the worker sends back to the Session. */
export type EngineResponse =
  | { type: "ready" }
  | { type: "log"; line: string }
  | { type: "result"; result: SimResult }
  | { type: "error"; message: string };

// TODO: replace with the generated Emscripten module loader once the WASM
// build exists. Something like:
//   const factory = (await import("./wasm/ngspice.js")).default;
//   const mod = await factory({ locateFile: (f) => new URL(`./wasm/${f}`, import.meta.url).href });
type NgspiceModule = unknown;
// eslint-disable-next-line prefer-const -- reassigned once the WASM module loads in the "init" handler
let _module: NgspiceModule | null = null;

function post(message: EngineResponse): void {
  (self as unknown as Worker).postMessage(message);
}

self.onmessage = async (event: MessageEvent<EngineRequest>) => {
  const msg = event.data;
  try {
    switch (msg.type) {
      case "init": {
        // TODO: instantiate the Ngspice WASM module and wire ngSpice_Init
        // callbacks (SendChar -> post {type:"log"}). Then post {type:"ready"}.
        void _module;
        throw new Error("ngspice.worker: WASM module not built yet (build/build-wasm.sh)");
      }
      case "run": {
        // TODO: buildDeck(msg.request) -> ngSpice_Circ -> ngSpice_Command("run")
        // -> read vectors -> post {type:"result"}.
        throw new Error("ngspice.worker: run not implemented (awaiting WASM bridge)");
      }
    }
  } catch (err) {
    post({ type: "error", message: err instanceof Error ? err.message : String(err) });
  }
};
