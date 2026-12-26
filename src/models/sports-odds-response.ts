import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaWithEventIdSchema, type MetaWithEventId } from "./meta-with-event-id.js";
import { sportsOddsSchema, type SportsOdds } from "./sports-odds.js";

export type SportsOddsResponse = {
  success: boolean;
  data: SportsOdds;
  meta: MetaWithEventId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsOddsResponseSchema: Schema<SportsOddsResponse> = s.object<SportsOddsResponse>(
  {
    success: s.boolean(),
    data: sportsOddsSchema,
    meta: metaWithEventIdSchema,
  },
  { additionalProperties: s.json() },
);
