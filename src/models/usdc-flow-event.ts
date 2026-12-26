import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { kindSchema, type Kind } from "./kind.js";

/** One USDC flow into or out of HyperCore. */
export type UsdcFlowEvent = {
  /**
   * The event's identity, `block_number:event_index`. Deduplicate and join pages on it:
   * `(timestamp, tx_hash)` is not unique, because a bridge batch finalizes up to 10 withdrawals
   * under one hash and one millisecond.
   */
  id: string;
  /** Execution time, RFC 3339 UTC with milliseconds. */
  timestamp: Date;
  /** `timestamp` as Unix milliseconds. */
  timestampMs: number;
  /**
   * `deposit` and `withdraw`: the Arbitrum bridge. `evm_in` and `evm_out`: USDC from and to
   * HyperEVM, which is also how CCTP moves USDC in and out of HyperCore.
   */
  kind: Kind;
  /** USDC moved, zero or more; `kind` gives the direction. */
  amountUsd: number;
  /** The withdrawal fee (1 USDC) or a transfer's fee charged in USDC, else 0. */
  feeUsd: number;
  /** The HyperCore account the USDC entered or left. */
  user: string | null;
  /** The HyperCore transaction hash. */
  txHash: string | null;
  /** HyperCore block number. */
  blockNumber: number;
  /** Position of the event within its block. */
  eventIndex: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const usdcFlowEventSchema: Schema<UsdcFlowEvent> = s.object<UsdcFlowEvent>(
  {
    id: s.string(),
    timestamp: s.dateTime(),
    timestampMs: s.int(),
    kind: kindSchema,
    amountUsd: s.float64(),
    feeUsd: s.float64(),
    user: s.nullable(s.string()),
    txHash: s.nullable(s.string()),
    blockNumber: s.int(),
    eventIndex: s.int(),
    _keysMap: {
      timestampMs: "timestamp_ms",
      amountUsd: "amount_usd",
      feeUsd: "fee_usd",
      txHash: "tx_hash",
      blockNumber: "block_number",
      eventIndex: "event_index",
    },
  },
  { additionalProperties: s.json() },
);
