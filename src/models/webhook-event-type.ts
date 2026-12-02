import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { costFloorSchema, type CostFloor } from "./cost-floor.js";
import { latencyClassSchema, type LatencyClass } from "./latency-class.js";
import { scopeSchema, type Scope } from "./scope.js";
import { webhookEventTypeMetricSchema, type WebhookEventTypeMetric } from "./webhook-event-type-metric.js";
import { webhookEventTypeParamSchema, type WebhookEventTypeParam } from "./webhook-event-type-param.js";

/**
 * One entry in the served webhook event catalog. Subscriptions are validated against this
 * declaration, so it is the authority on the filters, parameters and metrics an event type accepts.
 */
export type WebhookEventType = {
  /** Event type identifier. Send this as `event_type` when creating a subscription. */
  type: string;
  /** Version of the delivered payload shape for this event type. */
  schemaVersion: number;
  /**
   * True when the type accepts subscriptions. A type that is published but not yet live is refused
   * at create time.
   */
  live: boolean;
  /**
   * Who the event is about. `public` is market wide, `user` is your own account and platform
   * activity, and `addresses` reports only on wallets on your watched list.
   */
  scope: Scope;
  /** Venues the type covers. Empty when the type is not venue scoped. */
  venues: string[];
  /**
   * Filter keys the subscription config accepts for this type. A key that is not listed here is
   * refused rather than ignored.
   */
  filters: string[];
  /** Tunable parameters, keyed by parameter name. */
  params: Record<string, WebhookEventTypeParam>;
  /**
   * Metrics carried by the event, keyed by metric name. A condition may only reference a metric
   * declared here.
   */
  metrics: Record<string, WebhookEventTypeMetric>;
  /**
   * The smallest occurrence this type reports at all, below which nothing is detected. Null when
   * the type has no floor.
   */
  costFloor: CostFloor | null;
  /**
   * Rough delivery latency for the type, measured from the occurrence to the first delivery
   * attempt.
   */
  latencyClass: LatencyClass;
  /** What the event reports and what one occurrence means. */
  description: string;
  /** A worked example of a config for this type. */
  filtersExample: Record<string, unknown>;
  /**
   * Operator vocabulary, grouped: `number` (metric types `number` and `integer`), `text` (`string`
   * and `enum`), `boolean`, `timestamp`, and `any`, which applies to every metric. A condition on a
   * metric may use the operators of its group or of `any`.
   */
  operators: Record<string, unknown>;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

export const webhookEventTypeSchema: Schema<WebhookEventType> = s.object<WebhookEventType>(
  {
    type: s.string(),
    schemaVersion: s.int(),
    live: s.boolean(),
    scope: scopeSchema,
    venues: s.array(s.string()),
    filters: s.array(s.string()),
    params: s.record(
      s.string(),
      s.lazy(() => webhookEventTypeParamSchema),
    ),
    metrics: s.record(
      s.string(),
      s.lazy(() => webhookEventTypeMetricSchema),
    ),
    costFloor: s.nullable(s.lazy(() => costFloorSchema)),
    latencyClass: latencyClassSchema,
    description: s.string(),
    filtersExample: s.record(s.string(), s.unknown()),
    operators: s.record(s.string(), s.unknown()),
    _keysMap: {
      schemaVersion: "schema_version",
      costFloor: "cost_floor",
      latencyClass: "latency_class",
      filtersExample: "filters_example",
    },
  },
  { additionalProperties: s.json() },
);
