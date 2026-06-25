/**
 * Simulation session — the public API the rest of the app calls.
 *
 * A Session owns one Web Worker running the Ngspice WASM module. SPICE
 * simulations block; keeping them off the UI thread is non-negotiable, so all
 * real work is delegated to ngspice.worker.ts via postMessage. This file is the
 * ergonomic, promise-based façade over that message channel.
 */

import type { SimRequest, SimResult } from "@voltline/shared";

export type { SimResult, Signal } from "@voltline/shared";

export interface SessionOptions {
  /**
   * Factory for the worker. Defaulted by the bundler-specific entry so apps can
   * inject their own (e.g. Vite's `new Worker(new URL(...), { type: "module" })`).
   */
  spawnWorker: () => Worker;
}

export class Session {
  #worker: Worker | null = null;
  readonly #spawn: () => Worker;

  constructor(options: SessionOptions) {
    this.#spawn = options.spawnWorker;
  }

  /**
   * Boot the worker and load the WASM module.
   *
   * TODO: send an { type: "init" } message and await the worker's "ready"
   * response, which fires once Ngspice WASM has instantiated. Until the WASM
   * build exists (build/build-wasm.sh), the worker has nothing to load.
   */
  async init(): Promise<void> {
    this.#worker = this.#spawn();
    throw new Error(
      "engine: Session.init not implemented — depends on the Ngspice WASM build (see packages/engine/build/build-wasm.sh)",
    );
  }

  /**
   * Run one analysis and resolve with its signals.
   *
   * TODO: post a { type: "run", request } message, collect the streamed result
   * callbacks from libngspice, and assemble them into a SimResult. Ngspice
   * reports data through C callbacks (SendData/SendStat); the worker bridges
   * those to postMessage.
   */
  async run(_request: SimRequest): Promise<SimResult> {
    throw new Error("engine: Session.run not implemented — awaiting WASM worker bridge");
  }

  /** Tear down the worker and free the WASM instance. */
  dispose(): void {
    this.#worker?.terminate();
    this.#worker = null;
  }
}
