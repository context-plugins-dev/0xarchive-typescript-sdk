import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** USDC flow totals for one bucket. Buckets with no flows are returned with zeros. */
export type UsdcFlowVolumeBucket = {
  /** Bucket open time, RFC 3339 UTC. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /** USD of Arbitrum bridge deposits in the bucket, to the cent. */
  depositUsd: number;
  /** Number of Arbitrum bridge deposits in the bucket. */
  depositCount: number;
  /** USD of Arbitrum bridge withdrawals in the bucket, to the cent. */
  withdrawUsd: number;
  /** Number of Arbitrum bridge withdrawals in the bucket. */
  withdrawCount: number;
  /** USD of transfers from HyperEVM in the bucket, to the cent. */
  evmInUsd: number;
  /** Number of transfers from HyperEVM in the bucket. */
  evmInCount: number;
  /** USD of transfers to HyperEVM in the bucket, to the cent. */
  evmOutUsd: number;
  /** Number of transfers to HyperEVM in the bucket. */
  evmOutCount: number;
  /** Deposits and HyperEVM inflows less withdrawals and HyperEVM outflows, to the cent. */
  netUsd: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usdcFlowVolumeBucketSchema: Schema<UsdcFlowVolumeBucket> = s.object<UsdcFlowVolumeBucket>(
  {
    timestamp: s.dateTime(),
    timestampMs: s.int(),
    depositUsd: s.float64(),
    depositCount: s.int(),
    withdrawUsd: s.float64(),
    withdrawCount: s.int(),
    evmInUsd: s.float64(),
    evmInCount: s.int(),
    evmOutUsd: s.float64(),
    evmOutCount: s.int(),
    netUsd: s.float64(),
    _keysMap: {
      timestampMs: "timestamp_ms",
      depositUsd: "deposit_usd",
      depositCount: "deposit_count",
      withdrawUsd: "withdraw_usd",
      withdrawCount: "withdraw_count",
      evmInUsd: "evm_in_usd",
      evmInCount: "evm_in_count",
      evmOutUsd: "evm_out_usd",
      evmOutCount: "evm_out_count",
      netUsd: "net_usd",
    },
  },
  { additionalProperties: s.json() },
);
