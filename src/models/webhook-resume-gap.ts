import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { replayWindowSchema, type ReplayWindow } from "./replay-window.js";

/**
 * The window a resume just closed. Nothing is buffered while a rule is paused, so this describes
 * what was missed rather than replaying it.
 */
export type WebhookResumeGap = {
  /** Start of the gap. */
  pausedAt: Date | null;
  /** End of the gap. */
  resumedAt: Date | null;
  /** The gap as a window to re-read for yourself. */
  replayWindow: ReplayWindow;
  /**
   * Cause of the pause that was cleared. Null on a bulk resume whose rules were paused for more
   * than one reason; each rule then carries its own.
   */
  reason?: string | null;
  /** Distinct causes across the resumed rules. Present on a bulk resume only. */
  reasons?: string[];
  /** The cause in plain words. */
  pauseMessage?: string | null;
  /**
   * Matches suppressed inside the window. Null when the rules were address scoped, because a paused
   * address scoped rule is left out of the scan entirely and its occurrences were never looked at.
   */
  suppressedCount?: number | null;
  /**
   * Whether anything inside the window was counted. False means the count is null because nothing
   * was looked at, not because nothing happened.
   */
  counted: boolean;
  /** First suppressed match inside the window. */
  suppressedFirstAt?: Date | null;
  /** Most recent suppressed match inside the window. */
  suppressedLastAt?: Date | null;
  /**
   * How many of the resumed rules were address scoped, and therefore not counted. Present on a bulk
   * resume only.
   */
  uncountedSubscriptions?: number;
  /** What can and cannot be recovered for the window, and how. */
  note: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookResumeGapSchema: Schema<WebhookResumeGap> = s.object<WebhookResumeGap>(
  {
    pausedAt: s.nullable(s.dateTime()),
    resumedAt: s.nullable(s.dateTime()),
    replayWindow: replayWindowSchema,
    reason: s.optionalNullable(s.string()),
    reasons: s.optional(s.array(s.string())),
    pauseMessage: s.optionalNullable(s.string()),
    suppressedCount: s.optionalNullable(s.int()),
    counted: s.boolean(),
    suppressedFirstAt: s.optionalNullable(s.dateTime()),
    suppressedLastAt: s.optionalNullable(s.dateTime()),
    uncountedSubscriptions: s.optional(s.int()),
    note: s.string(),
    _keysMap: {
      pausedAt: "paused_at",
      resumedAt: "resumed_at",
      replayWindow: "replay_window",
      pauseMessage: "pause_message",
      suppressedCount: "suppressed_count",
      suppressedFirstAt: "suppressed_first_at",
      suppressedLastAt: "suppressed_last_at",
      uncountedSubscriptions: "uncounted_subscriptions",
    },
  },
  { additionalProperties: s.json() },
);
