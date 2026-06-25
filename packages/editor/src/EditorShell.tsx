/**
 * EditorShell — composes the three editor surfaces into one layout:
 * the schematic canvas, the netlist panel, and the results panel.
 *
 * It holds the working Schematic in state and passes it down. Running a
 * simulation is wired through the engine Session by the host app; this shell
 * only owns layout and the circuit model, not the WASM lifecycle.
 */

import { useState } from "react";
import type { Schematic, SimResult } from "@voltline/shared";
import { SchematicCanvas } from "./schematic/SchematicCanvas.js";
import { NetlistPanel } from "./netlist-view/NetlistPanel.js";
import { ResultsPanel } from "./results/ResultsPanel.js";

export interface EditorShellProps {
  initialSchematic?: Schematic;
  /** Persist callback (the paid layer wires this to the API). */
  onSave?: (schematic: Schematic) => void;
  /** Run callback (the host wires this to an engine Session). */
  onRun?: (schematic: Schematic) => Promise<SimResult>;
}

const EMPTY: Schematic = { components: [], wires: [] };

export function EditorShell({ initialSchematic = EMPTY, onSave, onRun }: EditorShellProps) {
  const [schematic, setSchematic] = useState<Schematic>(initialSchematic);
  const [result, setResult] = useState<SimResult | null>(null);

  // TODO: wire a "Run" action that calls onRun(schematic) and setResult(...).
  void onRun;
  void onSave;
  void setResult;

  return (
    <div className="vl-editor" style={{ display: "grid", gridTemplateColumns: "1fr 360px", height: "100%" }}>
      <SchematicCanvas schematic={schematic} onChange={setSchematic} />
      <aside style={{ display: "grid", gridTemplateRows: "1fr 1fr", borderLeft: "1px solid #1c2733" }}>
        <NetlistPanel schematic={schematic} />
        <ResultsPanel result={result} />
      </aside>
    </div>
  );
}
