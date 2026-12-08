import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { responseMetaSchema, type ResponseMeta } from "./response-meta.js";
import { symbolCoverageResponseSchema, type SymbolCoverageResponse } from "./symbol-coverage-response.js";

/**
 * With `0xArchive-Version: 2026-10-01`: the standard envelope, with the route's own object under
 * `data`.
 */
export type Version20261001GetSymbolCoverage = {
  /** @default true */
  success?: true;
  /** Per-symbol coverage response with gap detection */
  data: SymbolCoverageResponse;
  /**
   * Response metadata. Every 2xx JSON response carries `meta.request_id`; list payloads add
   * `count`; cursor-paged routes add `has_more` and, when another page follows, `next_cursor`;
   * per-symbol routes add `symbol` and `venue`. Fields that do not apply to a route are omitted.
   */
  meta: ResponseMeta;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const version20261001GetSymbolCoverageSchema: Schema<Version20261001GetSymbolCoverage> =
  s.object<Version20261001GetSymbolCoverage>(
    {
      success: s.defaulted(s.literal(true), true),
      data: symbolCoverageResponseSchema,
      meta: responseMetaSchema,
    },
    { additionalProperties: s.json() },
  );
