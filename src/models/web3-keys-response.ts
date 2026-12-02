import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { web3ApiKeySchema, type Web3ApiKey } from "./web3-api-key.js";

export type Web3KeysResponse = {
  keys?: Web3ApiKey[];
  /** The wallet address */
  walletAddress?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const web3KeysResponseSchema: Schema<Web3KeysResponse> = s.object<Web3KeysResponse>(
  {
    keys: s.optional(s.array(s.lazy(() => web3ApiKeySchema))),
    walletAddress: s.optional(s.string()),
    _keysMap: {
      walletAddress: "wallet_address",
    },
  },
  { additionalProperties: s.json() },
);
