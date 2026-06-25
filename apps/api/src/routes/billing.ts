import type { FastifyInstance } from "fastify";

/**
 * Billing — plan management and checkout.
 *
 * Placeholder handlers until a payment provider is wired. No real charging,
 * webhooks, or plan logic is implemented yet.
 */
export async function registerBillingRoutes(app: FastifyInstance) {
  app.get("/plan", async (_req, reply) => reply.code(501).send({ error: "billing.plan not implemented" }));
  app.post("/checkout", async (_req, reply) =>
    reply.code(501).send({ error: "billing.checkout not implemented" }),
  );
  app.post("/webhook", async (_req, reply) =>
    reply.code(501).send({ error: "billing.webhook not implemented" }),
  );
}
