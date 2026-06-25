import type { FastifyInstance } from "fastify";

/**
 * Shareable links — the "send a circuit with a URL" feature.
 *
 * Will mint and resolve ShareTokens (see @voltline/shared ShareTokenSchema).
 * Placeholder handlers until the data layer lands.
 */
export async function registerShareRoutes(app: FastifyInstance) {
  app.post("/", async (_req, reply) => reply.code(501).send({ error: "shares.create not implemented" }));
  app.get("/:token", async (_req, reply) => reply.code(501).send({ error: "shares.resolve not implemented" }));
  app.delete("/:token", async (_req, reply) => reply.code(501).send({ error: "shares.revoke not implemented" }));
}
