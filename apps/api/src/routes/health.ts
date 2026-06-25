import type { FastifyInstance } from "fastify";

/**
 * Liveness + readiness. Render's healthCheckPath (see render.yaml) hits
 * /healthz; /api/health is the same payload under the API prefix for clients.
 */
export function registerHealthRoutes(app: FastifyInstance) {
  const payload = () => ({
    status: "ok" as const,
    service: "voltline-api",
    time: new Date().toISOString(),
  });

  app.get("/healthz", async () => payload());
  app.get("/api/health", async () => payload());
}
