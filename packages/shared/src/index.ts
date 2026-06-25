/**
 * @voltline/shared
 *
 * The single source of truth for data shapes crossing the client/server line.
 * Defined with zod so the same schema both validates at runtime (API request
 * bodies) and produces the TypeScript type (via z.infer) used everywhere else.
 *
 * Design rule: we persist the *recipe* (schematic + netlist), never the
 * *results* (waveforms). Results are re-derived by re-running the simulation,
 * so storing them would bloat the database for no benefit.
 */

import { z } from "zod";

/* ------------------------------------------------------------------ */
/* Circuit model                                                       */
/* ------------------------------------------------------------------ */

/** A placed component instance on the schematic canvas. */
export const ComponentSchema = z.object({
  id: z.string(),
  /** SPICE device prefix drives the model, e.g. "R", "C", "L", "V", "D", "Q". */
  kind: z.string(),
  /** Reference designator shown to the user, e.g. "R1". */
  refdes: z.string(),
  /** Free-form parameters, e.g. { value: "10k" } or { model: "1N4148" }. */
  params: z.record(z.string()),
  position: z.object({ x: z.number(), y: z.number() }),
  rotation: z.number().default(0),
});
export type Component = z.infer<typeof ComponentSchema>;

/** A wire connecting component pins; nets are derived from connectivity. */
export const WireSchema = z.object({
  id: z.string(),
  from: z.object({ componentId: z.string(), pin: z.string() }),
  to: z.object({ componentId: z.string(), pin: z.string() }),
});
export type Wire = z.infer<typeof WireSchema>;

export const SchematicSchema = z.object({
  components: z.array(ComponentSchema),
  wires: z.array(WireSchema),
});
export type Schematic = z.infer<typeof SchematicSchema>;

/* ------------------------------------------------------------------ */
/* Simulation                                                          */
/* ------------------------------------------------------------------ */

/** Which analysis the engine should run. Mirrors SPICE .tran/.ac/.dc/.op. */
export const AnalysisSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("op") }),
  z.object({
    type: z.literal("tran"),
    step: z.string(),
    stop: z.string(),
    start: z.string().optional(),
  }),
  z.object({
    type: z.literal("ac"),
    sweep: z.enum(["dec", "oct", "lin"]),
    points: z.number().int().positive(),
    fStart: z.string(),
    fStop: z.string(),
  }),
  z.object({
    type: z.literal("dc"),
    source: z.string(),
    start: z.string(),
    stop: z.string(),
    step: z.string(),
  }),
]);
export type Analysis = z.infer<typeof AnalysisSchema>;

/**
 * A simulation request as handed to the engine. The engine accepts either a
 * structured schematic (which it flattens to a netlist) or a raw SPICE deck
 * typed directly in the netlist view — never both.
 */
export const SimRequestSchema = z.object({
  source: z.union([
    z.object({ kind: z.literal("schematic"), schematic: SchematicSchema }),
    z.object({ kind: z.literal("netlist"), deck: z.string() }),
  ]),
  analysis: AnalysisSchema,
});
export type SimRequest = z.infer<typeof SimRequestSchema>;

/**
 * Results live in memory only and are never persisted (we re-run instead of
 * storing waveforms), so they are plain interfaces rather than zod schemas —
 * Float64Array doesn't round-trip through JSON validation and doesn't need to.
 */
export interface Signal {
  name: string;
  /** x-axis: time for .tran, frequency for .ac, swept value for .dc. */
  x: Float64Array;
  /** y-axis aligned to x. For .ac these are magnitudes; phase TBD. */
  y: Float64Array;
}

export interface SimResult {
  analysis: Analysis["type"];
  signals: Signal[];
  /** Anything ngspice wrote to its log, surfaced for debugging. */
  log: string;
}

/* ------------------------------------------------------------------ */
/* Persistence (the paid layer)                                        */
/* ------------------------------------------------------------------ */

export const ProjectSchema = z.object({
  id: z.string().uuid(),
  ownerId: z.string().uuid(),
  teamId: z.string().uuid().nullable(),
  name: z.string().min(1),
  schematic: SchematicSchema,
  /** Last analysis the user ran; results themselves are never stored. */
  lastAnalysis: AnalysisSchema.nullable(),
  visibility: z.enum(["private", "unlisted", "public"]),
  createdAt: z.string().datetime(),
  updatedAt: z.string().datetime(),
});
export type Project = z.infer<typeof ProjectSchema>;

/** Immutable snapshot row backing version history. */
export const ProjectVersionSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  schematic: SchematicSchema,
  message: z.string().optional(),
  createdAt: z.string().datetime(),
});
export type ProjectVersion = z.infer<typeof ProjectVersionSchema>;

/**
 * Persisted metadata about a simulation that was run — NOT the waveforms.
 * Lets us show "last run" / history and (later) bill metered server-side runs.
 */
export const SimRunSchema = z.object({
  id: z.string().uuid(),
  projectId: z.string().uuid(),
  requestedBy: z.string().uuid(),
  analysis: AnalysisSchema,
  /** Where the simulation executed. Client runs are free; server runs metered. */
  ranOn: z.enum(["client", "server"]),
  status: z.enum(["ok", "error"]),
  /** Milliseconds the run took, for diagnostics and metering. */
  durationMs: z.number().nonnegative().nullable(),
  createdAt: z.string().datetime(),
});
export type SimRun = z.infer<typeof SimRunSchema>;

/** A shareable link to a project at a chosen visibility. */
export const ShareTokenSchema = z.object({
  token: z.string(),
  projectId: z.string().uuid(),
  createdBy: z.string().uuid(),
  access: z.enum(["view", "edit"]),
  expiresAt: z.string().datetime().nullable(),
  createdAt: z.string().datetime(),
});
export type ShareToken = z.infer<typeof ShareTokenSchema>;

export const UserSchema = z.object({
  id: z.string().uuid(),
  email: z.string().email(),
  displayName: z.string(),
  plan: z.enum(["free", "pro", "team"]),
  createdAt: z.string().datetime(),
});
export type User = z.infer<typeof UserSchema>;

export const TeamSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(1),
  createdAt: z.string().datetime(),
});
export type Team = z.infer<typeof TeamSchema>;
