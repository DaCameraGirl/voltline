/**
 * Netlist construction.
 *
 * Ngspice consumes a plain-text "deck" (the netlist plus analysis cards). This
 * module turns Voltline's structured Schematic into that text, and is the one
 * place that knows SPICE syntax. The netlist view in the editor can also hand
 * the engine a raw deck typed by the user, bypassing this entirely.
 */

import type { Analysis, Schematic, SimRequest } from "@voltline/shared";

/**
 * Flatten a structured schematic into a SPICE netlist body (device lines only,
 * no analysis cards).
 *
 * TODO: implement net extraction. Walk the wires to assign a node number to
 * each connected pin group, then emit one line per component referencing those
 * nodes. This is pure, deterministic, and unit-testable without the WASM
 * engine — a good first thing to build.
 */
export function schematicToNetlist(_schematic: Schematic): string {
  throw new Error(
    "netlist: schematicToNetlist not implemented — net extraction is the next pure-TS task",
  );
}

/** Render a SPICE analysis card, e.g. `.tran 1u 5m` or `.ac dec 100 1 1meg`. */
export function analysisCard(analysis: Analysis): string {
  switch (analysis.type) {
    case "op":
      return ".op";
    case "tran":
      return `.tran ${analysis.step} ${analysis.stop}${analysis.start ? ` ${analysis.start}` : ""}`;
    case "ac":
      return `.ac ${analysis.sweep} ${analysis.points} ${analysis.fStart} ${analysis.fStop}`;
    case "dc":
      return `.dc ${analysis.source} ${analysis.start} ${analysis.stop} ${analysis.step}`;
  }
}

/**
 * Assemble the full deck the engine will run: title line, device lines,
 * analysis card, and the trailing `.end`.
 */
export function buildDeck(request: SimRequest): string {
  const body =
    request.source.kind === "netlist"
      ? request.source.deck
      : schematicToNetlist(request.source.schematic);

  return ["* voltline", body, analysisCard(request.analysis), ".end", ""].join("\n");
}
