import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi = {
  Checkpoint: "checkpoint",
  _30S: "30s",
  _10S: "10s",
  _1S: "1s",
  Tick: "tick",
} as const;
export type Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi =
  | (typeof Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi)[keyof typeof Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi]
  | (string & {});

export const granularity0XarchiveLighterOnRobinhoodChainOrderBookApiSchema: EnumSchema<Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi> =
  s.enumOf<Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi>(
    Granularity0XarchiveLighterOnRobinhoodChainOrderBookApi,
  );
