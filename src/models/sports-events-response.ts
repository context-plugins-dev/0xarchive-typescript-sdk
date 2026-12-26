import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  meta0XArchiveSportsOddsApiSchema,
  type Meta0XArchiveSportsOddsApi,
} from "./meta0-xarchive-sports-odds-api.js";
import { sportsEventSchema, type SportsEvent } from "./sports-event.js";

export type SportsEventsResponse = {
  success: boolean;
  data: SportsEvent[];
  meta: Meta0XArchiveSportsOddsApi;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsEventsResponseSchema: Schema<SportsEventsResponse> = s.object<SportsEventsResponse>(
  {
    success: s.boolean(),
    data: s.array(s.lazy(() => sportsEventSchema)),
    meta: meta0XArchiveSportsOddsApiSchema,
  },
  { additionalProperties: s.json() },
);
