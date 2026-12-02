import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/**
 * `pending` is queued or waiting to retry, `delivered` landed, `failed` is the last attempt's
 * result, and `exhausted` means the retry window closed without success.
 */
export const State = {
  Pending: "pending",
  Delivered: "delivered",
  Failed: "failed",
  Exhausted: "exhausted",
} as const;
export type State = (typeof State)[keyof typeof State] | (string & {});

export const stateSchema: EnumSchema<State> = s.enumOf<State>(State);
