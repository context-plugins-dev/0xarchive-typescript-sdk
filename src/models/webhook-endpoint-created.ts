import * as s from "../core/validation/index.js";
import type { JsonValue, Schema } from "../core/validation/schema.js";
import { formatTelegramSchema, type FormatTelegram } from "./format-telegram.js";
import {
  status0XarchiveWebhooksEndpointsApiSchema,
  type Status0XarchiveWebhooksEndpointsApi,
} from "./status0-xarchive-webhooks-endpoints-api.js";

/**
 * A newly created endpoint, including the signing secret. This is one of the two responses that
 * carry the secret; the other is a rotation. Store it now, because it is not shown again.
 */
export type WebhookEndpointCreated = {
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
  format: FormatTelegram;
  /**
   * `active` is serving. `auto_disabled` means a long run of failed deliveries switched it off;
   * bring it back with the enable route, which also resets the failure count. `disabled` is
   * reserved.
   */
  status: Status0XarchiveWebhooksEndpointsApi;
  /** Failed attempts since the last success. Resets to zero on a delivery that lands. */
  consecutiveFailures: number;
  /** When the endpoint was created. */
  createdAt: Date;
  /**
   * Signing secret for this endpoint. Every delivery is signed with it, and your receiver verifies
   * the signature against it.
   */
  secret: string;
  /** Properties the service sent or accepts beyond those declared. */
  additionalProperties?: Record<string, JsonValue>;
};

const webhookEndpointCreatedProperties: s.Shape<WebhookEndpointCreated> = {
  id: s.string(),
  url: s.string(),
  description: s.string(),
  format: formatTelegramSchema,
  status: status0XarchiveWebhooksEndpointsApiSchema,
  consecutiveFailures: s.int(),
  createdAt: s.dateTime(),
  secret: s.string(),
  _keysMap: {
    consecutiveFailures: "consecutive_failures",
    createdAt: "created_at",
  },
};

export const webhookEndpointCreatedInternalSchema: Schema<WebhookEndpointCreated> =
  s.object<WebhookEndpointCreated>(webhookEndpointCreatedProperties, { additionalProperties: s.json() });

export const webhookEndpointCreatedSchema: Schema<WebhookEndpointCreated> = s.lazySchema(() =>
  s.object<WebhookEndpointCreated>(
    {
      ...webhookEndpointCreatedProperties,
      url: s.string().check(s.url()),
    },
    { additionalProperties: s.json() },
  ),
);
