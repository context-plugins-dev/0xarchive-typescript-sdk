import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";

/**
 * HIP-4 question: multi-choice resolver that groups N binary outcomes under one ballot. One named
 * outcome per choice plus a fallback outcome that wins when no named choice resolves.
 */
export type Hip4Question = {
  /** Question identifier. */
  questionId: number;
  /**
   * Question name as published on-chain (recurring markets use a generic name such as `Recurring`).
   */
  name: string;
  /** Pipe-delimited question metadata (class, underlying, expiry, price thresholds, period). */
  description: string;
  /** Outcome ID that resolves Yes when no named outcome does. */
  fallbackOutcomeId: number;
  /** Outcome IDs of the named choices grouped under this question. */
  namedOutcomeIds: number[];
  /** Subset of `named_outcome_ids` that have already settled. */
  settledNamedOutcomes: number[];
  /** When this question was first observed by 0xArchive (UTC). */
  firstSeenAt: Date;
  /** When this question row was last updated (UTC). */
  lastUpdatedAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const hip4QuestionSchema: Schema<Hip4Question> = s.object<Hip4Question>(
  {
    questionId: s.int(),
    name: s.string(),
    description: s.string(),
    fallbackOutcomeId: s.int(),
    namedOutcomeIds: s.array(s.int()),
    settledNamedOutcomes: s.array(s.int()),
    firstSeenAt: s.dateTime(),
    lastUpdatedAt: s.dateTime(),
    _keysMap: {
      questionId: "question_id",
      fallbackOutcomeId: "fallback_outcome_id",
      namedOutcomeIds: "named_outcome_ids",
      settledNamedOutcomes: "settled_named_outcomes",
      firstSeenAt: "first_seen_at",
      lastUpdatedAt: "last_updated_at",
    },
  },
  { additionalProperties: s.json() },
);
