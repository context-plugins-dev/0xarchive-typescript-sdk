import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const Method = {
  ExternalId: "external_id",
  ExactAlias: "exact_alias",
  Structured: "structured",
  Fuzzy: "fuzzy",
  Manual: "manual",
} as const;
export type Method = (typeof Method)[keyof typeof Method] | (string & {});

export const methodSchema: EnumSchema<Method> = s.enumOf<Method>(Method);
