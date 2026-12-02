import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/** Today's delivery budget. The budget resets on its own; a paused rule does not. */
export type WebhookDeliveryBudget = {
  /** Deliveries today. */
  used: number;
  /** Deliveries a day the plan allows. Null when the plan has no ceiling. */
  limit: number | null;
  /** Deliveries left today, never below zero. Null when the plan has no ceiling. */
  remaining: number | null;
  /** True when the plan has no daily ceiling. */
  unlimited: boolean;
  /** When the budget resets. */
  resetsAt: Date;
  /**
   * Present only while something is paused, to say that the reset time is the budget's and not the
   * pause's.
   */
  resetsAtNote?: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookDeliveryBudgetSchema: Schema<WebhookDeliveryBudget> = s.object<WebhookDeliveryBudget>(
  {
    used: s.int(),
    limit: s.nullable(s.int()),
    remaining: s.nullable(s.int()),
    unlimited: s.boolean(),
    resetsAt: s.dateTime(),
    resetsAtNote: s.optional(s.string()),
    _keysMap: {
      resetsAt: "resets_at",
      resetsAtNote: "resets_at_note",
    },
  },
  { additionalProperties: s.json() },
);
