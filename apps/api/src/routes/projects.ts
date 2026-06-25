import type { FastifyInstance } from "fastify";

/**
 * Project CRUD + version history (the core of the paid layer).
 *
 * Handlers are placeholders returning 501 until the Postgres data layer
 * (src/db) and auth (src/auth) land. Shapes they will validate against live in
 * @voltline/shared (ProjectSchema, ProjectVersionSchema).
 */
export async function registerProjectRoutes(app: FastifyInstance) {
  app.get("/", async (_req, reply) => reply.code(501).send({ error: "projects.list not implemented" }));
  app.post("/", async (_req, reply) => reply.code(501).send({ error: "projects.create not implemented" }));
  app.get("/:id", async (_req, reply) => reply.code(501).send({ error: "projects.get not implemented" }));
  app.put("/:id", async (_req, reply) => reply.code(501).send({ error: "projects.update not implemented" }));
  app.get("/:id/versions", async (_req, reply) =>
    reply.code(501).send({ error: "projects.versions not implemented" }),
  );
}
