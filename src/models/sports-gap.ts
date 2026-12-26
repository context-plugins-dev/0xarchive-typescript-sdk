import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { reasonSchema, type Reason } from "./reason.js";

export type SportsGap = {
  from: Date;
  fromMs: number;
  /** Gap end. */
  to: Date | null;
  /** In Unix ms. */
  toMs: number | null;
  reason: Reason;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsGapSchema: Schema<SportsGap> = s.object<SportsGap>(
  {
    from: s.dateTime(),
    fromMs: s.int(),
    to: s.nullable(s.dateTime()),
    toMs: s.nullable(s.int()),
    reason: reasonSchema,
    _keysMap: {
      fromMs: "from_ms",
      toMs: "to_ms",
    },
  },
  { additionalProperties: s.json() },
);
