/**
 * Share route — open a project from a shared link.
 *
 * Will GET /api/shares/:token, resolve to a project at the token's access level
 * (view/edit), and open the editor accordingly. Placeholder until the API lands.
 */

import { useParams } from "react-router-dom";

export function Share() {
  const { token } = useParams();
  // TODO: resolve the ShareToken, then render the editor read-only or editable.
  return (
    <section style={{ padding: 24 }}>
      <h1 style={{ fontSize: 20 }}>Shared circuit</h1>
      <p style={{ color: "#9fb3c8" }}>
        Resolving share token <code>{token}</code> is not implemented yet (API placeholder).
      </p>
    </section>
  );
}
