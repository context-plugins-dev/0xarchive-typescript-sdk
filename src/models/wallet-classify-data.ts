import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { classifiedWalletSchema, type ClassifiedWallet } from "./classified-wallet.js";

/** Bulk wallet classification response body. */
export type WalletClassifyData = {
  wallets: ClassifiedWallet[];
  /** Total wallets matching the filters. */
  total: number;
  /** Daily snapshot date. */
  date: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletClassifyDataSchema: Schema<WalletClassifyData> = s.object<WalletClassifyData>(
  {
    wallets: s.array(s.lazy(() => classifiedWalletSchema)),
    total: s.int(),
    date: s.string(),
  },
  { additionalProperties: s.json() },
);
