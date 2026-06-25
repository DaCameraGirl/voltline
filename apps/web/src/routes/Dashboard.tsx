/**
 * Dashboard route — the user's saved projects (paid layer).
 *
 * Will fetch GET /api/projects and list them. The API returns 501 today, so
 * this renders the honest empty/unauthenticated state rather than fake rows.
 */

import { Link } from "react-router-dom";

export function Dashboard() {
  // TODO: fetch("/api/projects"), handle auth, render the project grid.
  return (
    <section style={{ padding: 24, maxWidth: 720 }}>
      <h1 style={{ fontSize: 22 }}>Your projects</h1>
      <p style={{ color: "#9fb3c8" }}>
        Cloud save, version history, and sharing are the paid layer and aren&apos;t wired up yet.
      </p>
      <p>
        Jump into the <Link to="/editor" style={{ color: "#6fb3ff" }}>editor</Link> — it runs entirely in
        your browser, no account needed.
      </p>
    </section>
  );
}
