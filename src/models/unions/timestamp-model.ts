import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type TimestampModel = Date | number;

export const timestampModelSchema: Schema<TimestampModel> = s.of<TimestampModel>(
  s.union([s.dateTime(), s.int()]),
);
