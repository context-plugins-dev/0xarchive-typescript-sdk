import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

/** Feedback type. Security reports use type=other with category=security. */
export const Type = {
  Bug: "bug",
  Feature: "feature",
  Question: "question",
  Other: "other",
} as const;
export type Type = (typeof Type)[keyof typeof Type] | (string & {});

export const typeSchema: EnumSchema<Type> = s.enumOf<Type>(Type);
