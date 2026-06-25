import type { FastifyInstance } from "fastify";

/**
 * Teams + shared component libraries (the org-tier differentiator).
 *
 * Placeholder handlers until the data layer lands. Shapes in
 * @voltline/shared (TeamSchema).
 */
export async function registerTeamRoutes(app: FastifyInstance) {
  app.get("/", async (_req, reply) => reply.code(501).send({ error: "teams.list not implemented" }));
  app.post("/", async (_req, reply) => reply.code(501).send({ error: "teams.create not implemented" }));
  app.get("/:id/members", async (_req, reply) =>
    reply.code(501).send({ error: "teams.members not implemented" }),
  );
  app.get("/:id/library", async (_req, reply) =>
    reply.code(501).send({ error: "teams.library not implemented" }),
  );
}
