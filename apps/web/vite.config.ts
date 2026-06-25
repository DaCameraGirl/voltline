import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps asset URLs relative so the same build works on GitHub Pages
// (project subpath) and on the Render single-origin deploy.
export default defineConfig({
  base: "./",
  plugins: [react()],
  worker: {
    // The engine runs Ngspice WASM in a module worker; keep that format here.
    format: "es",
  },
  build: {
    target: "es2022",
    sourcemap: true,
  },
});
