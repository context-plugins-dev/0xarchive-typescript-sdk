import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3ChallengeRequest = {
  /** Ethereum wallet address */
  address: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3ChallengeRequestSchema: Schema<Web3ChallengeRequest> = s.object<Web3ChallengeRequest>(
  {
    address: s.string(),
  },
  { additionalProperties: s.json() },
);
