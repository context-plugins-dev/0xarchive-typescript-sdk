import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSeenSchema, type AccountSeen } from "./account-seen.js";
import { accountSummarySchema, type AccountSummary } from "./account-summary.js";
import { positionSchema, type Position } from "./position.js";

/** Positions of one wallet or account at one instant. */
export type WalletPositions = {
  positions: Position[];
  /**
   * Account summary on the first page of a snapshot read. Hyperliquid core: the wallet's summary
   * when the snapshot holds one. HIP-3: when the request is scoped to one dex. Lighter: position
   * aggregates when no `symbol` filter is set. Null otherwise, on later pages, and on as-of
   * reconstructions.
   */
  account: AccountSummary;
  /**
   * Present only when `positions` is empty: `flat` (activity is recorded but no position is open),
   * `never_seen` (no recorded activity in the covered history, with `meta.notice` and
   * `meta.coverage_from`), or `outside_coverage` (the requested instant is before coverage).
   */
  accountSeen?: AccountSeen;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const walletPositionsSchema: Schema<WalletPositions> = s.object<WalletPositions>(
  {
    positions: s.array(s.lazy(() => positionSchema)),
    account: accountSummarySchema,
    accountSeen: s.optional(s.lazy(() => accountSeenSchema)),
    _keysMap: {
      accountSeen: "account_seen",
    },
  },
  { additionalProperties: s.json() },
);
