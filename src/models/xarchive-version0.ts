import * as s from "../core/validation/index.js";
import type { EnumSchema } from "../core/validation/schema.js";

export const XArchiveVersion0 = {
  _20261001: "2026-10-01",
} as const;
export type XArchiveVersion0 = (typeof XArchiveVersion0)[keyof typeof XArchiveVersion0] | (string & {});

export const xArchiveVersion0Schema: EnumSchema<XArchiveVersion0> =
  s.enumOf<XArchiveVersion0>(XArchiveVersion0);
