import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { tierSchema, type Tier } from "./tier.js";

export type Web3SubscribeRequest = {
  /** Subscription tier to purchase */
  tier: Tier;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3SubscribeRequestSchema: Schema<Web3SubscribeRequest> = s.object<Web3SubscribeRequest>(
  {
    tier: tierSchema,
  },
  { additionalProperties: s.json() },
);
