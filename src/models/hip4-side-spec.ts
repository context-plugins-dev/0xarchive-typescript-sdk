import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  side0XArchiveHip4OutcomesInstrumentsApiSchema,
  type Side0XArchiveHip4OutcomesInstrumentsApi,
} from "./side0-xarchive-hip4-outcomes-instruments-api.js";

/**
 * Per-side spec nested in `Hip4OutcomeAggregate.side_specs`. One element per side (typically two:
 * side 0 = Yes, side 1 = No).
 */
export type Hip4SideSpec = {
  /** Side index: 0 = Yes, 1 = No */
  side: Side0XArchiveHip4OutcomesInstrumentsApi;
  /** Human label for this side */
  name: string;
  /**
   * Coin identifier for this side. Returned in `#`-prefixed form. REST paths accept either the bare
   * numeric id (e.g. `0`) or the `#`-prefixed form (e.g. `#0`).
   */
  coin: string;
  /** Public asset ID for this side */
  assetId: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4SideSpecSchema: Schema<Hip4SideSpec> = s.object<Hip4SideSpec>(
  {
    side: side0XArchiveHip4OutcomesInstrumentsApiSchema,
    name: s.string(),
    coin: s.string(),
    assetId: s.int(),
    _keysMap: {
      assetId: "asset_id",
    },
  },
  { additionalProperties: s.json() },
);
