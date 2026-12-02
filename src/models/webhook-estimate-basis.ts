import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { modeSchema, type Mode } from "./mode.js";

/** How the estimate was produced, so the numbers can be read for what they are. */
export type WebhookEstimateBasis = {
  /**
   * `exact` counted every occurrence in the window. `sampled` scaled the counts from a capped scan,
   * and the note says by how much. `replayed` re-ran a windowed rule over history at your own
   * parameters.
   */
  mode: Mode;
  /** What qualifies the numbers, when anything does. */
  note?: string | null;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEstimateBasisSchema: Schema<WebhookEstimateBasis> = s.object<WebhookEstimateBasis>(
  {
    mode: modeSchema,
    note: s.optionalNullable(s.string()),
  },
  { additionalProperties: s.json() },
);
