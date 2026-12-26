import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { methodSchema, type Method } from "./method.js";
import { startPrecisionSchema, type StartPrecision } from "./start-precision.js";
import {
  status0XArchiveSportsOddsApiSchema,
  type Status0XArchiveSportsOddsApi,
} from "./status0-xarchive-sports-odds-api.js";

export type SportsVenueEvent = {
  venue: string;
  venueEventId: string;
  method: Method;
  confidence: number;
  venueName: string;
  /** The venue's title. */
  title: string | null;
  /** As the venue writes it. */
  participantA: string | null;
  /** As the venue writes it. */
  participantB: string | null;
  participantAIsHome: boolean;
  /** The venue's own scheduled start. */
  scheduledStart: Date | null;
  /** In Unix ms. */
  scheduledStartMs: number | null;
  startPrecision: StartPrecision | null;
  status: Status0XArchiveSportsOddsApi | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const sportsVenueEventSchema: Schema<SportsVenueEvent> = s.object<SportsVenueEvent>(
  {
    venue: s.string(),
    venueEventId: s.string(),
    method: methodSchema,
    confidence: s.float64(),
    venueName: s.string(),
    title: s.nullable(s.string()),
    participantA: s.nullable(s.string()),
    participantB: s.nullable(s.string()),
    participantAIsHome: s.boolean(),
    scheduledStart: s.nullable(s.dateTime()),
    scheduledStartMs: s.nullable(s.int()),
    startPrecision: s.nullable(s.lazy(() => startPrecisionSchema)),
    status: s.nullable(s.lazy(() => status0XArchiveSportsOddsApiSchema)),
    _keysMap: {
      venueEventId: "venue_event_id",
      venueName: "venue_name",
      participantA: "participant_a",
      participantB: "participant_b",
      participantAIsHome: "participant_a_is_home",
      scheduledStart: "scheduled_start",
      scheduledStartMs: "scheduled_start_ms",
      startPrecision: "start_precision",
    },
  },
  { additionalProperties: s.json() },
);
