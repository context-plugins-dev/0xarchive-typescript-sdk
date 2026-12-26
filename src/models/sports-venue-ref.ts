import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";

export type SportsVenueRef = {
  venue: string;
  venueEventId: string;
  method: Method;
  confidence: number;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsVenueRefSchema: Schema<SportsVenueRef> = s.object<SportsVenueRef>(
  {
    venue: s.string(),
    venueEventId: s.string(),
    method: methodSchema,
    confidence: s.float64(),
    _keysMap: {
      venueEventId: "venue_event_id",
    },
  },
  { additionalProperties: s.json() },
);
