import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { accountSummarySchema, type AccountSummary } from "./account-summary.js";
import { positionsMetaSchema, type PositionsMeta } from "./positions-meta.js";

/** Account summaries (current: one per account or HIP-3 dex; history: one per hour). */
export type ApiResponseAccountSummaryArray = {
  success: boolean;
  data: AccountSummary[];
  /**
   * Response metadata of the account positions routes. Every instant is RFC 3339 UTC with
   * milliseconds and comes from the data, never the request time.
   */
  meta: PositionsMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const apiResponseAccountSummaryArraySchema: Schema<ApiResponseAccountSummaryArray> =
  s.object<ApiResponseAccountSummaryArray>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => accountSummarySchema)),
      meta: positionsMetaSchema,
    },
    { additionalProperties: s.json() },
  );
