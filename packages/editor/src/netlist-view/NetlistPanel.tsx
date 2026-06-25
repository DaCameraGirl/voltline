/**
 * NetlistPanel — shows the SPICE deck derived from the current schematic, and
 * (later) lets the user edit raw netlist text that feeds the engine directly.
 *
 * The structured-schematic path runs through @voltline/engine's
 * schematicToNetlist, which is not implemented yet, so this panel currently
 * renders only what it can without it.
 */

import type { Schematic } from "@voltline/shared";

export interface NetlistPanelProps {
  schematic: Schematic;
}

export function NetlistPanel({ schematic }: NetlistPanelProps) {
  // TODO: call schematicToNetlist(schematic) once net extraction exists, and
  // swap this for an editable Monaco-backed text view that can hand a raw deck
  // back to the engine.
  const componentCount = schematic.components.length;

  return (
    <section className="vl-netlist" style={{ padding: 12, borderBottom: "1px solid #1c2733", overflow: "auto" }}>
      <h2 style={{ font: "600 12px system-ui", color: "#7c8ea3", textTransform: "uppercase", letterSpacing: 1 }}>
        Netlist
      </h2>
      <pre style={{ font: "12px ui-monospace, monospace", color: "#9fb3c8", whiteSpace: "pre-wrap" }}>
        {componentCount === 0
          ? "* netlist appears here once the canvas has components"
          : `* ${componentCount} component(s) placed — netlist generation pending (engine TODO)`}
      </pre>
    </section>
  );
}
