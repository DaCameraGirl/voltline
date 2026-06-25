/**
 * Voltline API — the paid persistence layer.
 *
 * Fastify server exposing account/project/sharing/team/billing endpoints. The
 * free simulation path does NOT come through here: simulation runs client-side
 * in WASM, so this service stores the *recipe* (schematic + netlist) and never
 * touches a waveform. That keeps hosting cost tied to storage, not compute.
 *
 * Routes below are real, registered, and wired — but their handlers are
 * placeholders returning 501 until the data layer lands. Nothing here pretends
 * to be production-complete.
 */

import Fastify from "fastify";
import { registerHealthRoutes } from "./routes/health.js";
import { registerProjectRoutes } from "./routes/projects.js";
import { registerShareRoutes } from "./routes/shares.js";
import { registerTeamRoutes } from "./routes/teams.js";
import { registerBillingRoutes } from "./routes/billing.js";

export function buildServer() {
  const app = Fastify({ logger: true });

  registerHealthRoutes(app);
  app.register(registerProjectRoutes, { prefix: "/api/projects" });
  app.register(registerShareRoutes, { prefix: "/api/shares" });
  app.register(registerTeamRoutes, { prefix: "/api/teams" });
  app.register(registerBillingRoutes, { prefix: "/api/billing" });

  return app;
}

// Only start listening when run directly (not when imported by tests).
if (process.argv[1] && import.meta.url === `file://${process.argv[1]}`) {
  const app = buildServer();
  const port = Number(process.env.PORT ?? 3000);
  const host = "0.0.0.0";
  app.listen({ port, host }).catch((err) => {
    app.log.error(err);
    process.exit(1);
  });
}
