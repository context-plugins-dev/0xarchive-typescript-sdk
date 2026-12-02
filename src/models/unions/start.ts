import * as s from "../../core/validation/index.js";
import type { Schema } from "../../core/validation/schema.js";

export type Start = number | Date;

export const startSchema: Schema<Start> = s.of<Start>(s.union([s.int(), s.dateTime()]));
