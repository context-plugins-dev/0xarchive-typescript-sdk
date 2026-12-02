import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3RevokeRequest = {
  /** The SIWE message from the challenge endpoint */
  message: string;
  /** Hex-encoded signature from personal_sign (0x-prefixed) */
  signature: string;
  /** UUID of the key to revoke */
  keyId: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3RevokeRequestSchema: Schema<Web3RevokeRequest> = s.object<Web3RevokeRequest>(
  {
    message: s.string(),
    signature: s.string(),
    keyId: s.string(),
    _keysMap: {
      keyId: "key_id",
    },
  },
  { additionalProperties: s.json() },
);
