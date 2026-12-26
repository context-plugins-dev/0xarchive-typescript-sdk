import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

export type Data = {
  /** Feedback receipt identifier. Quote it if you contact support about this report. */
  id: string;
  /** @default "received" */
  status?: "received";
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const dataSchema: Schema<Data> = s.object<Data>(
  {
    id: s.string(),
    status: s.defaulted(s.literal("received"), "received"),
  },
  { additionalProperties: s.json() },
);
