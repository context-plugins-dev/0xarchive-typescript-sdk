import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi = {
  Checkpoint: "checkpoint",
  _30S: "30s",
  _10S: "10s",
  _1S: "1s",
  Tick: "tick",
} as const;
export type Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi =
  | (typeof Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi)[keyof typeof Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi]
  | (string & {});

export const granularity0XArchiveLighterOnRobinhoodChainOrderBookApiSchema: EnumSchema<Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi> =
  s.enumOf<Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi>(
    Granularity0XArchiveLighterOnRobinhoodChainOrderBookApi,
  );
