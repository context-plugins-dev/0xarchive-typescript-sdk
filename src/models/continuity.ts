import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `ok` when `start_position` continues the previous leg exactly, `inferred` when it was bridged,
 * `first_seen` for the first leg recorded for the account and market, `quarantined` when the chain
 * is broken and the leg is held out of position state.
 */
export const Continuity = {
  Ok: "ok",
  Inferred: "inferred",
  FirstSeen: "first_seen",
  Quarantined: "quarantined",
} as const;
export type Continuity = (typeof Continuity)[keyof typeof Continuity] | (string & {});

export const continuitySchema: EnumSchema<Continuity> = s.enumOf<Continuity>(Continuity);
