import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import {
  format0XArchiveWebhooksEndpointsApiSchema,
  type Format0XArchiveWebhooksEndpointsApi,
} from "./format0-xarchive-webhooks-endpoints-api.js";
import {
  status0XArchiveWebhooksEndpointsApiSchema,
  type Status0XArchiveWebhooksEndpointsApi,
} from "./status0-xarchive-webhooks-endpoints-api.js";

/**
 * A delivery destination. The signing secret is not part of this shape: it is returned once when
 * the endpoint is created and again when it is rotated, and never on a list.
 */
export type WebhookEndpoint = {
  /** Endpoint identifier. */
  id: string;
  /** HTTPS destination that receives deliveries. */
  url: string;
  /** Your own label for the endpoint. */
  description: string;
  /**
   * How deliveries are rendered. `json`: the signed JSON envelope (`WebhookDeliveryEnvelope`).
   * `discord` and `slack`: a chat message in that service's webhook format, still signed.
   * `telegram`: a message posted to a connected Telegram chat; Telegram endpoints are created by
   * connecting a chat, not by URL, and their deliveries carry no signature.
   */
  format: Format0XArchiveWebhooksEndpointsApi;
  /**
   * `active` is serving. `auto_disabled` means a long run of failed deliveries switched it off;
   * bring it back with the enable route, which also resets the failure count. `disabled` is
   * reserved.
   */
  status: Status0XArchiveWebhooksEndpointsApi;
  /** Failed attempts since the last success. Resets to zero on a delivery that lands. */
  consecutiveFailures: number;
  /** When the endpoint was created. */
  createdAt: Date;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointProperties: s.Shape<WebhookEndpoint> = {
  id: s.string(),
  url: s.string(),
  description: s.string(),
  format: format0XArchiveWebhooksEndpointsApiSchema,
  status: status0XArchiveWebhooksEndpointsApiSchema,
  consecutiveFailures: s.int(),
  createdAt: s.dateTime(),
  _keysMap: {
    consecutiveFailures: "consecutive_failures",
    createdAt: "created_at",
  },
};

export const webhookEndpointInternalSchema: Schema<WebhookEndpoint> = s.object<WebhookEndpoint>(
  webhookEndpointProperties,
  { additionalProperties: s.json() },
);

export const webhookEndpointSchema: Schema<WebhookEndpoint> = s.lazySchema(() =>
  s.object<WebhookEndpoint>(
    {
      ...webhookEndpointProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
