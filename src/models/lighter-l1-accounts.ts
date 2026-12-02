import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { lighterL1AccountSchema, type LighterL1Account } from "./lighter-l1-account.js";

/** Lighter mainnet accounts owned by one L1 address. */
export type LighterL1Accounts = {
  /** L1 address, lowercase. */
  l1Address: string;
  /** Number of accounts the address owns (across all pages). */
  totalAccounts: number;
  accounts: LighterL1Account[];
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const lighterL1AccountsSchema: Schema<LighterL1Accounts> = s.object<LighterL1Accounts>(
  {
    l1Address: s.string(),
    totalAccounts: s.int(),
    accounts: s.array(s.lazy(() => lighterL1AccountSchema)),
    _keysMap: {
      l1Address: "l1_address",
      totalAccounts: "total_accounts",
    },
  },
  { additionalProperties: s.json() },
);
