import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  metaSportsOddsHistoryResponseSchema,
  type MetaSportsOddsHistoryResponse,
} from "./meta-sports-odds-history-response.js";
import { sportsHistoryRowSchema, type SportsHistoryRow } from "./sports-history-row.js";

export type SportsOddsHistoryResponse = {
  success: boolean;
  data: SportsHistoryRow[];
  meta: MetaSportsOddsHistoryResponse;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsOddsHistoryResponseSchema: Schema<SportsOddsHistoryResponse> =
  s.object<SportsOddsHistoryResponse>(
    {
      success: s.boolean(),
      data: s.array(s.lazy(() => sportsHistoryRowSchema)),
      meta: metaSportsOddsHistoryResponseSchema,
    },
    { additionalProperties: s.json() },
  );
