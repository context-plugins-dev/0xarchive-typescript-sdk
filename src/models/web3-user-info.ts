import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Web3UserInfo = {
  id: string;
  /** Account email associated with the wallet user. */
  email: string;
  /** Current subscription tier. */
  tier: string;
  /** Authenticated wallet address. */
  walletAddress: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3UserInfoSchema: Schema<Web3UserInfo> = s.object<Web3UserInfo>(
  {
    id: s.string(),
    email: s.string(),
    tier: s.string(),
    walletAddress: s.string(),
    _keysMap: {
      walletAddress: "wallet_address",
    },
  },
  { additionalProperties: s.json() },
);
