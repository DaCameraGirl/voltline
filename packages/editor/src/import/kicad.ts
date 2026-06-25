/**
 * Import / export seams.
 *
 * Voltline meets engineers where they already are: import a KiCAD schematic or
 * netlist into the internal model, and export the current circuit back out as a
 * SPICE deck. Both are stubs with fixed signatures so the UI can wire buttons
 * now; the parsing/serialization is later work.
 */

import type { Schematic } from "@voltline/shared";

/**
 * Parse a KiCAD `.kicad_sch` or exported netlist into Voltline's model.
 *
 * TODO: implement an S-expression reader for `.kicad_sch` (KiCAD 6+ format).
 * Start with the netlist export (simpler, flat) before the full schematic.
 */
export function importKicad(_source: string): Schematic {
  throw new Error("editor/import: importKicad not implemented — KiCAD S-expr parser is later work");
}

/**
 * Serialize the current schematic to a SPICE deck for download.
 *
 * Delegates to the engine's netlist builder; throws until net extraction
 * (engine schematicToNetlist) exists.
 */
export function exportNetlist(_schematic: Schematic): string {
  throw new Error("editor/import: exportNetlist not implemented — depends on engine net extraction");
}
