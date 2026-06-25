/**
 * App shell + routing.
 *
 * Four sections mirror the product surface:
 *   /            Dashboard — list of the user's projects (paid layer)
 *   /editor      Editor    — the free, client-side simulation workspace
 *   /project/:id Project   — a saved project loaded from the API
 *   /share/:token Share    — a read/edit link target
 *
 * HashRouter (not BrowserRouter) so the static build works on GitHub Pages,
 * which has no server-side rewrite to index.html for deep links.
 */

import type { ReactNode } from "react";
import { HashRouter, Routes, Route, Link } from "react-router-dom";
import { Dashboard } from "./routes/Dashboard.js";
import { Editor } from "./routes/Editor.js";
import { Project } from "./routes/Project.js";
import { Share } from "./routes/Share.js";

function Chrome({ children }: { children: ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateRows: "auto 1fr", height: "100vh" }}>
      <header
        style={{
          display: "flex",
          alignItems: "center",
          gap: 16,
          padding: "10px 16px",
          borderBottom: "1px solid #1c2733",
        }}
      >
        <strong style={{ letterSpacing: 0.5 }}>⚡ Voltline</strong>
        <nav style={{ display: "flex", gap: 12, fontSize: 14 }}>
          <Link to="/" style={{ color: "#9fb3c8" }}>Dashboard</Link>
          <Link to="/editor" style={{ color: "#9fb3c8" }}>Editor</Link>
        </nav>
        <span style={{ marginLeft: "auto", fontSize: 12, color: "#46566a" }}>
          production scaffold · engine in progress
        </span>
      </header>
      <main style={{ overflow: "hidden" }}>{children}</main>
    </div>
  );
}

export function App() {
  return (
    <HashRouter>
      <Chrome>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/editor" element={<Editor />} />
          <Route path="/project/:id" element={<Project />} />
          <Route path="/share/:token" element={<Share />} />
        </Routes>
      </Chrome>
    </HashRouter>
  );
}
