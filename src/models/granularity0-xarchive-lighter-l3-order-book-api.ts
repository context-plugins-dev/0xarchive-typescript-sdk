import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Granularity0XArchiveLighterL3OrderBookApi = {
  Checkpoint: "checkpoint",
  _30S: "30s",
  _10S: "10s",
  _1S: "1s",
  Tick: "tick",
} as const;
export type Granularity0XArchiveLighterL3OrderBookApi =
  | (typeof Granularity0XArchiveLighterL3OrderBookApi)[keyof typeof Granularity0XArchiveLighterL3OrderBookApi]
  | (string & {});

export const granularity0XArchiveLighterL3OrderBookApiSchema: EnumSchema<Granularity0XArchiveLighterL3OrderBookApi> =
  s.enumOf<Granularity0XArchiveLighterL3OrderBookApi>(Granularity0XArchiveLighterL3OrderBookApi);
