import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Status0XArchiveHip3BuilderPerpsOrdersApi = {
  Open: "open",
  Filled: "filled",
  Canceled: "canceled",
  Triggered: "triggered",
  ForceCanceled: "force_canceled",
} as const;
export type Status0XArchiveHip3BuilderPerpsOrdersApi =
  | (typeof Status0XArchiveHip3BuilderPerpsOrdersApi)[keyof typeof Status0XArchiveHip3BuilderPerpsOrdersApi]
  | (string & {});

export const status0XArchiveHip3BuilderPerpsOrdersApiSchema: EnumSchema<Status0XArchiveHip3BuilderPerpsOrdersApi> =
  s.enumOf<Status0XArchiveHip3BuilderPerpsOrdersApi>(Status0XArchiveHip3BuilderPerpsOrdersApi);
