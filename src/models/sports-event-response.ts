import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { metaWithEventIdSchema, type MetaWithEventId } from "./meta-with-event-id.js";
import { sportsEventDetailSchema, type SportsEventDetail } from "./sports-event-detail.js";

export type SportsEventResponse = {
  success: boolean;
  data: SportsEventDetail;
  meta: MetaWithEventId;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsEventResponseSchema: Schema<SportsEventResponse> = s.object<SportsEventResponse>(
  {
    success: s.boolean(),
    data: sportsEventDetailSchema,
    meta: metaWithEventIdSchema,
  },
  { additionalProperties: s.json() },
);
