/**
 * Data layer (Postgres).
 *
 * Not implemented yet. Plan: a typed query layer (Drizzle or Prisma) over the
 * Postgres provisioned by render.yaml (DATABASE_URL). Tables mirror the
 * persisted schemas in @voltline/shared: users, teams, projects,
 * project_versions, sim_runs, share_tokens.
 *
 * Reminder: we store the circuit recipe and run *metadata*, never waveforms.
 */

export interface Db {
  // TODO: expose typed repositories, e.g. projects.findById(id), once the
  // migration tool and connection pool are chosen and wired.
  readonly connected: boolean;
}

export function createDb(_databaseUrl: string): Db {
  throw new Error("db: not implemented — choose Drizzle/Prisma and wire DATABASE_URL");
}
