import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3RevokeResponse = {
  /** Confirmation message */
  message?: string;
  /** The wallet address that owned the key */
  walletAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3RevokeResponseSchema: Schema<Web3RevokeResponse> = s.object<Web3RevokeResponse>(
  {
    message: s.optional(s.string()),
    walletAddress: s.optional(s.string()),
    _keysMap: {
      walletAddress: "wallet_address",
    },
  },
  { additionalProperties: s.json() },
);
