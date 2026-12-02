import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { apiMetaSchema, type ApiMeta } from "./api-meta.js";
import { liquidationLevelsDataSchema, type LiquidationLevelsData } from "./liquidation-levels-data.js";

/** API response containing projected forced-liquidation levels for one snapshot. */
export type ApiResponseLiquidationLevels = {
  success?: boolean;
  /**
   * Projected forced-liquidation levels computed from clearinghouse positions and margin state
   * (positions plus maintenance-margin tiers), aggregated into price buckets around the snapshot
   * mark price. Snapshots are computed roughly every 5 minutes; snapshot_ts identifies the snapshot
   * served.
   */
  data?: LiquidationLevelsData;
  /** Response metadata */
  meta?: ApiMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseLiquidationLevelsSchema: Schema<ApiResponseLiquidationLevels> =
  s.object<ApiResponseLiquidationLevels>(
    {
      success: s.optional(s.boolean()),
      data: s.optional(s.lazy(() => liquidationLevelsDataSchema)),
      meta: s.optional(s.lazy(() => apiMetaSchema)),
    },
    { additionalProperties: s.json() },
  );
