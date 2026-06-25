/**
 * Editor route — the free, no-account workspace.
 *
 * Mounts the EditorShell from @voltline/editor. The "run" path will spawn an
 * engine Session backed by the Ngspice WASM worker; that worker isn't built
 * yet, so onRun is left unwired here (the shell shows its empty results state).
 */

import { EditorShell } from "@voltline/editor";

export function Editor() {
  // TODO: construct an engine Session with a Vite module worker:
  //   new Worker(new URL("@voltline/engine/worker", import.meta.url), { type: "module" })
  // and pass onRun={(s) => session.run(...)} once the WASM build exists.
  return <EditorShell />;
}
