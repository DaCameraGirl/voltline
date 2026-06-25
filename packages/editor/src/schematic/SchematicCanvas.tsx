/**
 * SchematicCanvas — the drawing surface.
 *
 * Planned as a plain SVG canvas: components are <g> groups, wires are <path>s,
 * hit-testing runs against the model rather than the DOM. Starts empty on
 * purpose — Voltline ships no built-in demo circuit presented as product
 * content. First real milestone: place/move/delete one component and draw a
 * wire between two pins.
 */

import type { Schematic } from "@voltline/shared";

export interface SchematicCanvasProps {
  schematic: Schematic;
  onChange: (next: Schematic) => void;
}

export function SchematicCanvas({ schematic, onChange }: SchematicCanvasProps) {
  // TODO: render <svg> with a grid; map schematic.components -> <g>, wires ->
  // <path>; add pointer handlers that produce a new Schematic and call onChange.
  void onChange;

  return (
    <div className="vl-canvas" style={{ position: "relative", background: "#0c1218", overflow: "hidden" }}>
      <svg width="100%" height="100%" role="img" aria-label="Schematic canvas (empty)">
        <defs>
          <pattern id="vl-grid" width="16" height="16" patternUnits="userSpaceOnUse">
            <path d="M16 0H0V16" fill="none" stroke="#15202b" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#vl-grid)" />
        {/* TODO: render schematic.components and schematic.wires here */}
      </svg>
      {schematic.components.length === 0 && (
        <p style={{ position: "absolute", inset: 0, display: "grid", placeItems: "center", color: "#46566a", margin: 0 }}>
          Empty canvas — drawing tools land in a later milestone.
        </p>
      )}
    </div>
  );
}
