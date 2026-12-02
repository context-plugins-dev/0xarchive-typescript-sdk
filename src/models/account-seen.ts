import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * Present only when `positions` is empty: `flat` (activity is recorded but no position is open),
 * `never_seen` (no recorded activity in the covered history, with `meta.notice` and
 * `meta.coverage_from`), or `outside_coverage` (the requested instant is before coverage).
 */
export const AccountSeen = {
  Flat: "flat",
  NeverSeen: "never_seen",
  OutsideCoverage: "outside_coverage",
} as const;
export type AccountSeen = (typeof AccountSeen)[keyof typeof AccountSeen] | (string & {});

export const accountSeenSchema: EnumSchema<AccountSeen> = s.enumOf<AccountSeen>(AccountSeen);
