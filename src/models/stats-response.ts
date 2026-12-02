import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Public lightweight API/site statistics. */
export type StatsResponse = {
  /** Current L4 open-order count used by public status/product surfaces. */
  l4OpenOrders?: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const statsResponseSchema: Schema<StatsResponse> = s.object<StatsResponse>(
  {
    l4OpenOrders: s.optional(s.int()),
    _keysMap: {
      l4OpenOrders: "l4_open_orders",
    },
  },
  { additionalProperties: s.json() },
);
