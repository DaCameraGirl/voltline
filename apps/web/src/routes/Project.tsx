/**
 * Project route — load a saved project by id and open it in the editor.
 *
 * Will GET /api/projects/:id, validate against ProjectSchema, and hand the
 * schematic to EditorShell as initialSchematic. Placeholder until the API and
 * auth land.
 */

import { useParams } from "react-router-dom";

export function Project() {
  const { id } = useParams();
  // TODO: fetch the project, then render <EditorShell initialSchematic={...} onSave={...} />
  return (
    <section style={{ padding: 24 }}>
      <h1 style={{ fontSize: 20 }}>Project {id}</h1>
      <p style={{ color: "#9fb3c8" }}>Loading saved projects is not implemented yet (API placeholder).</p>
    </section>
  );
}
