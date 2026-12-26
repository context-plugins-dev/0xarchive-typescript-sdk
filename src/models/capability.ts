import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { cadenceSchema, type Cadence } from "./cadence.js";
import { venue0XArchiveSystemApiSchema, type Venue0XArchiveSystemApi } from "./venue0-xarchive-system-api.js";

/**
 * One venue and datatype the API serves: its REST routes, WebSocket channels, live and replay
 * availability, the first served instant, cadence, page limit and accepted intervals.
 */
export type Capability = {
  /**
   * Venue, as `meta.venue` names it. `all` marks a datatype that is not tied to one venue: the
   * sports odds rows (`sports_events`, `sports_odds`) and the SEC rows (`sec_filings`, `sec_facts`,
   * `sec_documents`).
   */
  venue: Venue0XArchiveSystemApi;
  /**
   * Datatype identifier, stable across venues (for example `l2_orderbook`, `l2_full_depth`,
   * `l4_diffs`, `l4_orders`, `trades`, `candles`, `funding`, `oi`, `liquidations`, `order_flow`,
   * `positions`). New datatypes can be added; treat unknown values as opaque.
   */
  datatype: string;
  /** REST route templates that serve the datatype on this venue. */
  restRoutes: string[];
  /** WebSocket channels for this venue and datatype. Empty when the datatype is REST only. */
  wsChannels: string[];
  /** A WebSocket subscription streams it live. */
  live: boolean;
  /** A WebSocket replay serves its history. */
  replay: boolean;
  /**
   * First served instant, RFC 3339 UTC with milliseconds. Null where the datatype has no venue-wide
   * floor; `/v1/symbols` gives per-symbol coverage.
   */
  availableFrom: Date | null;
  /**
   * Present only when coverage before this instant is partial. Every event is covered from
   * complete_from; earlier data back to available_from is a subset.
   */
  completeFrom?: Date;
  /**
   * Present only when WebSocket replay starts at a different instant than REST. Replay reaches back
   * to replay_from.
   */
  replayFrom?: Date;
  /**
   * `event`: one row per exchange event. `snapshot`: periodic state. `sample`: periodic metric
   * readings. `interval`: buckets of the `interval` parameter. `reference`: catalog data.
   */
  cadence: Cadence;
  /** Largest `limit` one page accepts. Null when the route is not paged. */
  pageLimit: number | null;
  /** Values `interval` accepts. Empty when the datatype has no `interval` parameter. */
  intervals: string[];
  /** Venue-specific notes, for example replay behaviour or a policy floor. */
  notes: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const capabilitySchema: Schema<Capability> = s.object<Capability>(
  {
    venue: venue0XArchiveSystemApiSchema,
    datatype: s.string(),
    restRoutes: s.array(s.string()),
    wsChannels: s.array(s.string()),
    live: s.boolean(),
    replay: s.boolean(),
    availableFrom: s.nullable(s.dateTime()),
    completeFrom: s.optional(s.dateTime()),
    replayFrom: s.optional(s.dateTime()),
    cadence: cadenceSchema,
    pageLimit: s.nullable(s.int()),
    intervals: s.array(s.string()),
    notes: s.nullable(s.string()),
    _keysMap: {
      restRoutes: "rest_routes",
      wsChannels: "ws_channels",
      availableFrom: "available_from",
      completeFrom: "complete_from",
      replayFrom: "replay_from",
      pageLimit: "page_limit",
    },
  },
  { additionalProperties: s.json() },
);
