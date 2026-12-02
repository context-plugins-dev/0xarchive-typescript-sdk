import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3KeysRequest = {
  /** The SIWE message from the challenge endpoint */
  message: string;
  /** Hex-encoded signature from personal_sign (0x-prefixed) */
  signature: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3KeysRequestSchema: Schema<Web3KeysRequest> = s.object<Web3KeysRequest>(
  {
    message: s.string(),
    signature: s.string(),
  },
  { additionalProperties: s.json() },
);
