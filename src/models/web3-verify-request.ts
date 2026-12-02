import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3VerifyRequest = {
  /** SIWE message returned by `/v1/auth/web3/challenge` and signed by the wallet. */
  message: string;
  /** 65-byte hex ECDSA signature, with or without 0x prefix. */
  signature: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3VerifyRequestSchema: Schema<Web3VerifyRequest> = s.object<Web3VerifyRequest>(
  {
    message: s.string(),
    signature: s.string(),
  },
  { additionalProperties: s.json() },
);
