/**
 * @voltline/editor
 *
 * The React circuit editor: a schematic canvas plus netlist and results panels.
 * Components accept and emit the shared Schematic model and talk to the engine
 * through @voltline/engine's typed Session — they do not embed the simulator.
 *
 * Nothing here renders a finished editor yet. Each component is a real,
 * typed shell with its props fixed and the interactive behavior marked TODO,
 * so the web app can compose the layout now and we fill in drawing/sim later.
 */

export { EditorShell } from "./EditorShell.js";
export { SchematicCanvas } from "./schematic/SchematicCanvas.js";
export { NetlistPanel } from "./netlist-view/NetlistPanel.js";
export { ResultsPanel } from "./results/ResultsPanel.js";
export { exportNetlist, importKicad } from "./import/kicad.js";
