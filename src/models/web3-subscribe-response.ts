import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3SubscribeResponse = {
  /** The generated API key for the new subscription */
  apiKey?: string;
  /** The subscription tier activated */
  tier?: string;
  /** Subscription expiration date (30 days from purchase) */
  expiresAt?: Date;
  /** The wallet address associated with the subscription */
  walletAddress?: string;
  /** On-chain transaction hash for the USDC transfer (if settled) */
  txHash?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3SubscribeResponseSchema: Schema<Web3SubscribeResponse> = s.object<Web3SubscribeResponse>(
  {
    apiKey: s.optional(s.string()),
    tier: s.optional(s.string()),
    expiresAt: s.optional(s.dateTime()),
    walletAddress: s.optional(s.string()),
    txHash: s.optionalNullable(s.string()),
    _keysMap: {
      apiKey: "api_key",
      expiresAt: "expires_at",
      walletAddress: "wallet_address",
      txHash: "tx_hash",
    },
  },
  { additionalProperties: s.json() },
);
