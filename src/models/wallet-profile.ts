import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { walletProfileMetricsSchema, type WalletProfileMetrics } from "./wallet-profile-metrics.js";

export type WalletProfile = {
  /** Wallet address, lowercase. */
  address?: string;
  /**
   * Behavioral metrics for one wallet. Ratios run from 0 to 1 unless noted; USD values use fill or
   * order price times size.
   */
  metrics?: WalletProfileMetrics;
  /** Lookback window that was applied, for example `24h`. */
  period?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletProfileSchema: Schema<WalletProfile> = s.object<WalletProfile>(
  {
    address: s.optional(s.string()),
    metrics: s.optional(s.lazy(() => walletProfileMetricsSchema)),
    period: s.optional(s.string()),
  },
  { additionalProperties: s.json() },
);
