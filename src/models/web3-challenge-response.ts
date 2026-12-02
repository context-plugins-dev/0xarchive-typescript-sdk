import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3ChallengeResponse = {
  /** SIWE message to sign with personal_sign (EIP-191) */
  message?: string;
  /** Single-use nonce (expires after 10 minutes) */
  nonce?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3ChallengeResponseSchema: Schema<Web3ChallengeResponse> = s.object<Web3ChallengeResponse>(
  {
    message: s.optional(s.string()),
    nonce: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
