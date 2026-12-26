import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * A known window in which order book updates were not recorded. `start` is the last recorded update
 * before the window and `end` the first after it.
 */
export type CaptureGap = {
  /** Last recorded order book update before the window (RFC 3339, UTC). */
  start: Date;
  /** First recorded order book update after the window (RFC 3339, UTC). */
  end: Date;
  /** `start` in Unix milliseconds. */
  startMs: number;
  /** `end` in Unix milliseconds. */
  endMs: number;
  /**
   * Why the updates are missing. `capture_stall`: they were not recorded. `venue_maintenance`
   * (Lighter only): Lighter itself stopped trading in the same window.
   */
  kind: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const captureGapSchema: Schema<CaptureGap> = s.object<CaptureGap>(
  {
    start: s.dateTime(),
    end: s.dateTime(),
    startMs: s.int(),
    endMs: s.int(),
    kind: s.string(),
    _keysMap: {
      startMs: "start_ms",
      endMs: "end_ms",
    },
  },
  { additionalProperties: s.json() },
);
