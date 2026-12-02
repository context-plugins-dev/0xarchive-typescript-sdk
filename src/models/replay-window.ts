import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** The gap as a window to re-read for yourself. */
export type ReplayWindow = {
  /** Window start. */
  start?: Date | null;
  /** Window end. */
  end?: Date | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const replayWindowSchema: Schema<ReplayWindow> = s.object<ReplayWindow>(
  {
    start: s.optionalNullable(s.dateTime()),
    end: s.optionalNullable(s.dateTime()),
  },
  { additionalProperties: s.json() },
);
