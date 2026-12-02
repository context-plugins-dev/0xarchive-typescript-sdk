import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { walletClassifyMetricsSchema, type WalletClassifyMetrics } from "./wallet-classify-metrics.js";

/** Wallet plus its precomputed behavior metrics. */
export type ClassifiedWallet = {
  /** Wallet address. */
  address: string;
  /** Precomputed wallet behavior metrics. */
  metrics: WalletClassifyMetrics;
  /** Metric lookback period. */
  period: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const classifiedWalletSchema: Schema<ClassifiedWallet> = s.object<ClassifiedWallet>(
  {
    address: s.string(),
    metrics: walletClassifyMetricsSchema,
    period: s.string(),
  },
  { additionalProperties: s.json() },
);
