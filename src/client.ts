import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { DataQuality } from "./resources/data-quality.js";
import { Feedback } from "./resources/feedback.js";
import { Hip3BuilderPerpsBreadth } from "./resources/hip3-builder-perps-breadth.js";
import { Hip3BuilderPerpsCandles } from "./resources/hip3-builder-perps-candles.js";
import { Hip3BuilderPerpsConvenience } from "./resources/hip3-builder-perps-convenience.js";
import { Hip3BuilderPerpsFullDepthL2OrderBook } from "./resources/hip3-builder-perps-full-depth-l2-order-book.js";
import { Hip3BuilderPerpsFunding } from "./resources/hip3-builder-perps-funding.js";
import { Hip3BuilderPerpsInstruments } from "./resources/hip3-builder-perps-instruments.js";
import { Hip3BuilderPerpsL4OrderBook } from "./resources/hip3-builder-perps-l4-order-book.js";
import { Hip3BuilderPerpsLiquidations } from "./resources/hip3-builder-perps-liquidations.js";
import { Hip3BuilderPerpsOpenInterest } from "./resources/hip3-builder-perps-open-interest.js";
import { Hip3BuilderPerpsOracle } from "./resources/hip3-builder-perps-oracle.js";
import { Hip3BuilderPerpsOrderBook } from "./resources/hip3-builder-perps-order-book.js";
import { Hip3BuilderPerpsOrders } from "./resources/hip3-builder-perps-orders.js";
import { Hip3BuilderPerpsPositioning } from "./resources/hip3-builder-perps-positioning.js";
import { Hip3BuilderPerpsPositions } from "./resources/hip3-builder-perps-positions.js";
import { Hip3BuilderPerpsTradeIntent } from "./resources/hip3-builder-perps-trade-intent.js";
import { Hip3BuilderPerpsTrades } from "./resources/hip3-builder-perps-trades.js";
import { Hip3BuilderPerpsWallets } from "./resources/hip3-builder-perps-wallets.js";
import { Hip3Liquidations } from "./resources/hip3-liquidations.js";
import { Hip3Orders } from "./resources/hip3-orders.js";
import { Hip4OutcomesCandles } from "./resources/hip4-outcomes-candles.js";
import { Hip4OutcomesConvenience } from "./resources/hip4-outcomes-convenience.js";
import { Hip4OutcomesInstruments } from "./resources/hip4-outcomes-instruments.js";
import { Hip4OutcomesOpenInterest } from "./resources/hip4-outcomes-open-interest.js";
import { Hip4OutcomesOrderBook } from "./resources/hip4-outcomes-order-book.js";
import { Hip4OutcomesOrders } from "./resources/hip4-outcomes-orders.js";
import { Hip4OutcomesOutcomes } from "./resources/hip4-outcomes-outcomes.js";
import { Hip4OutcomesQuestions } from "./resources/hip4-outcomes-questions.js";
import { Hip4OutcomesTrades } from "./resources/hip4-outcomes-trades.js";
import { HyperliquidBreadth } from "./resources/hyperliquid-breadth.js";
import { HyperliquidCandles } from "./resources/hyperliquid-candles.js";
import { HyperliquidConvenience } from "./resources/hyperliquid-convenience.js";
import { HyperliquidFactors } from "./resources/hyperliquid-factors.js";
import { HyperliquidFullDepthL2OrderBook } from "./resources/hyperliquid-full-depth-l2-order-book.js";
import { HyperliquidFunding } from "./resources/hyperliquid-funding.js";
import { HyperliquidInstruments } from "./resources/hyperliquid-instruments.js";
import { HyperliquidL4OrderBook } from "./resources/hyperliquid-l4-order-book.js";
import { HyperliquidLiquidations } from "./resources/hyperliquid-liquidations.js";
import { HyperliquidOpenInterest } from "./resources/hyperliquid-open-interest.js";
import { HyperliquidOrderBook } from "./resources/hyperliquid-order-book.js";
import { HyperliquidOrders } from "./resources/hyperliquid-orders.js";
import { HyperliquidPositioning } from "./resources/hyperliquid-positioning.js";
import { HyperliquidPositions } from "./resources/hyperliquid-positions.js";
import { HyperliquidSpotCandles } from "./resources/hyperliquid-spot-candles.js";
import { HyperliquidSpotOrderBook } from "./resources/hyperliquid-spot-order-book.js";
import { HyperliquidSpot } from "./resources/hyperliquid-spot.js";
import { HyperliquidTradeIntent } from "./resources/hyperliquid-trade-intent.js";
import { HyperliquidTrades } from "./resources/hyperliquid-trades.js";
import { HyperliquidUsdcFlows } from "./resources/hyperliquid-usdc-flows.js";
import { HyperliquidWallets } from "./resources/hyperliquid-wallets.js";
import { Legacy } from "./resources/legacy.js";
import { LighterCandles } from "./resources/lighter-candles.js";
import { LighterConvenience } from "./resources/lighter-convenience.js";
import { LighterFunding } from "./resources/lighter-funding.js";
import { LighterInstruments } from "./resources/lighter-instruments.js";
import { LighterL3OrderBook } from "./resources/lighter-l3-order-book.js";
import { LighterLiquidations } from "./resources/lighter-liquidations.js";
import { LighterOnRobinhoodChainCandles } from "./resources/lighter-on-robinhood-chain-candles.js";
import { LighterOnRobinhoodChainConvenience } from "./resources/lighter-on-robinhood-chain-convenience.js";
import { LighterOnRobinhoodChainFunding } from "./resources/lighter-on-robinhood-chain-funding.js";
import { LighterOnRobinhoodChainInstruments } from "./resources/lighter-on-robinhood-chain-instruments.js";
import { LighterOnRobinhoodChainLiquidations } from "./resources/lighter-on-robinhood-chain-liquidations.js";
import { LighterOnRobinhoodChainOpenInterest } from "./resources/lighter-on-robinhood-chain-open-interest.js";
import { LighterOnRobinhoodChainOrderBook } from "./resources/lighter-on-robinhood-chain-order-book.js";
import { LighterOnRobinhoodChainPositions } from "./resources/lighter-on-robinhood-chain-positions.js";
import { LighterOnRobinhoodChainTrades } from "./resources/lighter-on-robinhood-chain-trades.js";
import { LighterOpenInterest } from "./resources/lighter-open-interest.js";
import { LighterOrderBook } from "./resources/lighter-order-book.js";
import { LighterPositions } from "./resources/lighter-positions.js";
import { LighterTrades } from "./resources/lighter-trades.js";
import { SportsOddsApi } from "./resources/sports-odds-api.js";
import { System } from "./resources/system.js";
import { Web3Authentication } from "./resources/web3-authentication.js";
import { WebhooksCatalogAndLimits } from "./resources/webhooks-catalog-and-limits.js";
import { WebhooksDeliveries } from "./resources/webhooks-deliveries.js";
import { WebhooksEndpoints } from "./resources/webhooks-endpoints.js";
import { WebhooksPreviews } from "./resources/webhooks-previews.js";
import { WebhooksSubscriptions } from "./resources/webhooks-subscriptions.js";
import { WebhooksWatchedAddresses } from "./resources/webhooks-watched-addresses.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * REST API for current and historical market data from Hyperliquid and Lighter. Hyperliquid
 * coverage includes core perpetuals, Spot, HIP-3 builder perpetuals, and HIP-4 outcome markets.
 * Lighter coverage includes two deployments: Lighter mainnet under /v1/lighter and Lighter on
 * Robinhood Chain under /v1/rh-lighter. Account positions are available for Hyperliquid core,
 * HIP-3, and both Lighter deployments. Coverage and access requirements vary by route. See
 * https://docs.0xarchive.io/ for authentication, limits, and examples.
 */
export class Xarchive0Client {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #dataQuality?: DataQuality;
  #feedback?: Feedback;
  #hip3BuilderPerpsBreadth?: Hip3BuilderPerpsBreadth;
  #hip3BuilderPerpsCandles?: Hip3BuilderPerpsCandles;
  #hip3BuilderPerpsConvenience?: Hip3BuilderPerpsConvenience;
  #hip3BuilderPerpsFullDepthL2OrderBook?: Hip3BuilderPerpsFullDepthL2OrderBook;
  #hip3BuilderPerpsFunding?: Hip3BuilderPerpsFunding;
  #hip3BuilderPerpsInstruments?: Hip3BuilderPerpsInstruments;
  #hip3BuilderPerpsL4OrderBook?: Hip3BuilderPerpsL4OrderBook;
  #hip3BuilderPerpsLiquidations?: Hip3BuilderPerpsLiquidations;
  #hip3BuilderPerpsOpenInterest?: Hip3BuilderPerpsOpenInterest;
  #hip3BuilderPerpsOracle?: Hip3BuilderPerpsOracle;
  #hip3BuilderPerpsOrderBook?: Hip3BuilderPerpsOrderBook;
  #hip3BuilderPerpsOrders?: Hip3BuilderPerpsOrders;
  #hip3BuilderPerpsPositioning?: Hip3BuilderPerpsPositioning;
  #hip3BuilderPerpsPositions?: Hip3BuilderPerpsPositions;
  #hip3BuilderPerpsTradeIntent?: Hip3BuilderPerpsTradeIntent;
  #hip3BuilderPerpsTrades?: Hip3BuilderPerpsTrades;
  #hip3BuilderPerpsWallets?: Hip3BuilderPerpsWallets;
  #hip3Liquidations?: Hip3Liquidations;
  #hip3Orders?: Hip3Orders;
  #hip4OutcomesCandles?: Hip4OutcomesCandles;
  #hip4OutcomesConvenience?: Hip4OutcomesConvenience;
  #hip4OutcomesInstruments?: Hip4OutcomesInstruments;
  #hip4OutcomesOpenInterest?: Hip4OutcomesOpenInterest;
  #hip4OutcomesOrderBook?: Hip4OutcomesOrderBook;
  #hip4OutcomesOrders?: Hip4OutcomesOrders;
  #hip4OutcomesOutcomes?: Hip4OutcomesOutcomes;
  #hip4OutcomesQuestions?: Hip4OutcomesQuestions;
  #hip4OutcomesTrades?: Hip4OutcomesTrades;
  #hyperliquidBreadth?: HyperliquidBreadth;
  #hyperliquidCandles?: HyperliquidCandles;
  #hyperliquidConvenience?: HyperliquidConvenience;
  #hyperliquidFactors?: HyperliquidFactors;
  #hyperliquidFullDepthL2OrderBook?: HyperliquidFullDepthL2OrderBook;
  #hyperliquidFunding?: HyperliquidFunding;
  #hyperliquidInstruments?: HyperliquidInstruments;
  #hyperliquidL4OrderBook?: HyperliquidL4OrderBook;
  #hyperliquidLiquidations?: HyperliquidLiquidations;
  #hyperliquidOpenInterest?: HyperliquidOpenInterest;
  #hyperliquidOrderBook?: HyperliquidOrderBook;
  #hyperliquidOrders?: HyperliquidOrders;
  #hyperliquidPositioning?: HyperliquidPositioning;
  #hyperliquidPositions?: HyperliquidPositions;
  #hyperliquidSpot?: HyperliquidSpot;
  #hyperliquidSpotCandles?: HyperliquidSpotCandles;
  #hyperliquidSpotOrderBook?: HyperliquidSpotOrderBook;
  #hyperliquidTradeIntent?: HyperliquidTradeIntent;
  #hyperliquidTrades?: HyperliquidTrades;
  #hyperliquidUsdcFlows?: HyperliquidUsdcFlows;
  #hyperliquidWallets?: HyperliquidWallets;
  #legacy?: Legacy;
  #lighterCandles?: LighterCandles;
  #lighterConvenience?: LighterConvenience;
  #lighterFunding?: LighterFunding;
  #lighterInstruments?: LighterInstruments;
  #lighterL3OrderBook?: LighterL3OrderBook;
  #lighterLiquidations?: LighterLiquidations;
  #lighterOnRobinhoodChainCandles?: LighterOnRobinhoodChainCandles;
  #lighterOnRobinhoodChainConvenience?: LighterOnRobinhoodChainConvenience;
  #lighterOnRobinhoodChainFunding?: LighterOnRobinhoodChainFunding;
  #lighterOnRobinhoodChainInstruments?: LighterOnRobinhoodChainInstruments;
  #lighterOnRobinhoodChainLiquidations?: LighterOnRobinhoodChainLiquidations;
  #lighterOnRobinhoodChainOpenInterest?: LighterOnRobinhoodChainOpenInterest;
  #lighterOnRobinhoodChainOrderBook?: LighterOnRobinhoodChainOrderBook;
  #lighterOnRobinhoodChainPositions?: LighterOnRobinhoodChainPositions;
  #lighterOnRobinhoodChainTrades?: LighterOnRobinhoodChainTrades;
  #lighterOpenInterest?: LighterOpenInterest;
  #lighterOrderBook?: LighterOrderBook;
  #lighterPositions?: LighterPositions;
  #lighterTrades?: LighterTrades;
  #sportsOddsApi?: SportsOddsApi;
  #system?: System;
  #web3Authentication?: Web3Authentication;
  #webhooksCatalogAndLimits?: WebhooksCatalogAndLimits;
  #webhooksDeliveries?: WebhooksDeliveries;
  #webhooksEndpoints?: WebhooksEndpoints;
  #webhooksPreviews?: WebhooksPreviews;
  #webhooksSubscriptions?: WebhooksSubscriptions;
  #webhooksWatchedAddresses?: WebhooksWatchedAddresses;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "XARCHIVE0_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "Xarchive0Client/1.19.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "1.19.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  /**
   * Data quality monitoring: system status, coverage, incidents, latency, and SLA metrics. Every
   * data quality route requires an API key.
   */
  get dataQuality(): DataQuality {
    return (this.#dataQuality ??= new DataQuality(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Anonymous and signed-in product feedback submissions.
   */
  get feedback(): Feedback {
    return (this.#feedback ??= new Feedback(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * HIP-3 market breadth: the percentage of eligible instruments above their current UTC-session
   * VWAP (every plan), and above their n-day moving average (Build, Pro, Scale and Enterprise
   * plans).
   */
  get hip3BuilderPerpsBreadth(): Hip3BuilderPerpsBreadth {
    return (this.#hip3BuilderPerpsBreadth ??= new Hip3BuilderPerpsBreadth(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps OHLCV candle data. Intervals: 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w. Coverage is
   * symbol-specific; verify the selected market before choosing a time range.
   */
  get hip3BuilderPerpsCandles(): Hip3BuilderPerpsCandles {
    return (this.#hip3BuilderPerpsCandles ??= new Hip3BuilderPerpsCandles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 convenience endpoints: freshness, summary, and price history.
   */
  get hip3BuilderPerpsConvenience(): Hip3BuilderPerpsConvenience {
    return (this.#hip3BuilderPerpsConvenience ??= new Hip3BuilderPerpsConvenience(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Full-depth aggregated L2 order book snapshots, checkpoint history, and diffs for HIP-3 builder
   * perps derived from L4 data. Full-depth checkpoints and diffs where available.
   */
  get hip3BuilderPerpsFullDepthL2OrderBook(): Hip3BuilderPerpsFullDepthL2OrderBook {
    return (this.#hip3BuilderPerpsFullDepthL2OrderBook ??= new Hip3BuilderPerpsFullDepthL2OrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps funding rate history. Coverage is symbol-specific; inspect `/v1/symbols`
   * `coverage_by_type.funding` before choosing a time range.
   */
  get hip3BuilderPerpsFunding(): Hip3BuilderPerpsFunding {
    return (this.#hip3BuilderPerpsFunding ??= new Hip3BuilderPerpsFunding(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps instrument discovery. Use this route with `/v1/symbols` `coverage_by_type`
   * to resolve the current inventory and schema-specific dates.
   */
  get hip3BuilderPerpsInstruments(): Hip3BuilderPerpsInstruments {
    return (this.#hip3BuilderPerpsInstruments ??= new Hip3BuilderPerpsInstruments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Individual order-level (L4) orderbook data for HIP-3 builder perps.
   */
  get hip3BuilderPerpsL4OrderBook(): Hip3BuilderPerpsL4OrderBook {
    return (this.#hip3BuilderPerpsL4OrderBook ??= new Hip3BuilderPerpsL4OrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps liquidation-related fills. Coverage is symbol-specific; verify the selected
   * market before choosing a time range.
   */
  get hip3BuilderPerpsLiquidations(): Hip3BuilderPerpsLiquidations {
    return (this.#hip3BuilderPerpsLiquidations ??= new Hip3BuilderPerpsLiquidations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps historical open interest data. Coverage is symbol-specific; inspect
   * `/v1/symbols` `coverage_by_type.oi` before choosing a time range.
   */
  get hip3BuilderPerpsOpenInterest(): Hip3BuilderPerpsOpenInterest {
    return (this.#hip3BuilderPerpsOpenInterest ??= new Hip3BuilderPerpsOpenInterest(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get hip3BuilderPerpsOracle(): Hip3BuilderPerpsOracle {
    return (this.#hip3BuilderPerpsOracle ??= new Hip3BuilderPerpsOracle(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps venue-native L2 order book snapshots. Native Hyperliquid source snapshots
   * are capped at 20 levels per side; use the full-depth L2 routes for full-depth aggregated L2.
   */
  get hip3BuilderPerpsOrderBook(): Hip3BuilderPerpsOrderBook {
    return (this.#hip3BuilderPerpsOrderBook ??= new Hip3BuilderPerpsOrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Order lifecycle events for HIP-3 builder perps.
   */
  get hip3BuilderPerpsOrders(): Hip3BuilderPerpsOrders {
    return (this.#hip3BuilderPerpsOrders ??= new Hip3BuilderPerpsOrders(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Every active HIP-3 perp over a trailing window in one response: open interest change, taker
   * flow, liquidations and typical moves. Build, Pro, Scale and Enterprise plans.
   */
  get hip3BuilderPerpsPositioning(): Hip3BuilderPerpsPositioning {
    return (this.#hip3BuilderPerpsPositioning ??= new Hip3BuilderPerpsPositioning(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 builder perpetual positions by wallet address, optionally scoped to one dex: current and
   * as-of positions, account summaries per dex, hourly history, the position change log, the
   * funding each position paid or received, and market-wide listings. Change log from October 13,
   * 2025; hourly history from June 7, 2026 18:00 UTC (later for some dexes); funding payments from
   * October 13, 2025 13:00 UTC; live snapshots every 5 minutes.
   */
  get hip3BuilderPerpsPositions(): Hip3BuilderPerpsPositions {
    return (this.#hip3BuilderPerpsPositions ??= new Hip3BuilderPerpsPositions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Why a HIP-3 market traded, per interval: volume by intent (opens, profit taken, stops, flips),
   * market-maker volume, and the aggregate position and flow of the market's winners and losers.
   * Build, Pro, Scale and Enterprise plans.
   */
  get hip3BuilderPerpsTradeIntent(): Hip3BuilderPerpsTradeIntent {
    return (this.#hip3BuilderPerpsTradeIntent ??= new Hip3BuilderPerpsTradeIntent(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-3 Builder Perps historical trade/fill data. Coverage is symbol-specific; inspect
   * `/v1/symbols` `coverage_by_type.trades` before choosing a time range.
   */
  get hip3BuilderPerpsTrades(): Hip3BuilderPerpsTrades {
    return (this.#hip3BuilderPerpsTrades ??= new Hip3BuilderPerpsTrades(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Wallet behavioral metrics for HIP-3 builder perps: per-wallet profiles and filtered wallet
   * lists.
   */
  get hip3BuilderPerpsWallets(): Hip3BuilderPerpsWallets {
    return (this.#hip3BuilderPerpsWallets ??= new Hip3BuilderPerpsWallets(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get hip3Liquidations(): Hip3Liquidations {
    return (this.#hip3Liquidations ??= new Hip3Liquidations(this.#rawClient, this.#servers, this.#auth));
  }

  get hip3Orders(): Hip3Orders {
    return (this.#hip3Orders ??= new Hip3Orders(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * OHLCV candles for HIP-4 outcome sides. Prices are implied probabilities (0..1); quote_volume in
   * USDH.
   */
  get hip4OutcomesCandles(): Hip4OutcomesCandles {
    return (this.#hip4OutcomesCandles ??= new Hip4OutcomesCandles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-4 convenience endpoints: freshness, summary, and price history. `mark_price` for HIP-4 is
   * an implied probability in [0,1], not a USD price.
   */
  get hip4OutcomesConvenience(): Hip4OutcomesConvenience {
    return (this.#hip4OutcomesConvenience ??= new Hip4OutcomesConvenience(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-4 per-side instrument discovery (one row per `#N` coin). Each outcome has two sides: side 0
   * (Yes) and side 1 (No). Coins are `#`-prefixed. Data from May 2026.
   */
  get hip4OutcomesInstruments(): Hip4OutcomesInstruments {
    return (this.#hip4OutcomesInstruments ??= new Hip4OutcomesInstruments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-4 outcome markets per-side open interest history. Display/paired/parity aggregates live on
   * the `/outcomes/{outcome_id}` detail endpoint, not here. Data from May 2026.
   */
  get hip4OutcomesOpenInterest(): Hip4OutcomesOpenInterest {
    return (this.#hip4OutcomesOpenInterest ??= new Hip4OutcomesOpenInterest(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-4 outcome markets L2 and L4 order book snapshots and diffs. Coins are referenced by numeric
   * id (0, 1, 10, 11, ...); the `#`-prefixed form is also accepted. Data from May 2026.
   */
  get hip4OutcomesOrderBook(): Hip4OutcomesOrderBook {
    return (this.#hip4OutcomesOrderBook ??= new Hip4OutcomesOrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Order lifecycle events for HIP-4 outcome markets: placements, cancellations, fills, and TP/SL
   * triggers.
   */
  get hip4OutcomesOrders(): Hip4OutcomesOrders {
    return (this.#hip4OutcomesOrders ??= new Hip4OutcomesOrders(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * HIP-4 outcome market discovery (one row per outcome, both sides combined). Use these to
   * enumerate live and settled binary outcome markets. Data from May 2026.
   */
  get hip4OutcomesOutcomes(): Hip4OutcomesOutcomes {
    return (this.#hip4OutcomesOutcomes ??= new Hip4OutcomesOutcomes(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get hip4OutcomesQuestions(): Hip4OutcomesQuestions {
    return (this.#hip4OutcomesQuestions ??= new Hip4OutcomesQuestions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * HIP-4 outcome markets historical trade/fill data. Data from May 2026.
   */
  get hip4OutcomesTrades(): Hip4OutcomesTrades {
    return (this.#hip4OutcomesTrades ??= new Hip4OutcomesTrades(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Hyperliquid core perpetual breadth: the percentage of eligible instruments above their current
   * UTC-session VWAP (every plan; namespace maps are always empty), and above their n-day moving
   * average (Build, Pro, Scale and Enterprise plans).
   */
  get hyperliquidBreadth(): HyperliquidBreadth {
    return (this.#hyperliquidBreadth ??= new HyperliquidBreadth(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Hyperliquid OHLCV candle data. Intervals: 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w.
   */
  get hyperliquidCandles(): HyperliquidCandles {
    return (this.#hyperliquidCandles ??= new HyperliquidCandles(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Hyperliquid convenience endpoints: freshness, summary, and price history.
   */
  get hyperliquidConvenience(): HyperliquidConvenience {
    return (this.#hyperliquidConvenience ??= new HyperliquidConvenience(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid core perpetual factors: every perp's momentum score at an hour, and the hourly
   * returns of the long-short momentum factor. Build, Pro, Scale and Enterprise plans.
   */
  get hyperliquidFactors(): HyperliquidFactors {
    return (this.#hyperliquidFactors ??= new HyperliquidFactors(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Full-depth aggregated L2 order book snapshots, checkpoint history, and diffs for Hyperliquid
   * perpetuals derived from L4 data. Full-depth checkpoints and diffs where available.
   */
  get hyperliquidFullDepthL2OrderBook(): HyperliquidFullDepthL2OrderBook {
    return (this.#hyperliquidFullDepthL2OrderBook ??= new HyperliquidFullDepthL2OrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid funding rate history. Data from May 2023.
   */
  get hyperliquidFunding(): HyperliquidFunding {
    return (this.#hyperliquidFunding ??= new HyperliquidFunding(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Hyperliquid available trading instruments and their specifications. Authenticated inventory
   * contains 232 core perpetual rows.
   */
  get hyperliquidInstruments(): HyperliquidInstruments {
    return (this.#hyperliquidInstruments ??= new HyperliquidInstruments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Individual resting-order (L4) book state for Hyperliquid perpetuals, including price, size,
   * order ID, wallet attribution, queue priority, diffs, and checkpoints.
   */
  get hyperliquidL4OrderBook(): HyperliquidL4OrderBook {
    return (this.#hyperliquidL4OrderBook ??= new HyperliquidL4OrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid liquidation events with user attribution. Served from December 22, 2025; older rows
   * exist but are not served.
   */
  get hyperliquidLiquidations(): HyperliquidLiquidations {
    return (this.#hyperliquidLiquidations ??= new HyperliquidLiquidations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid historical open interest and market context data. Data from May 2023.
   */
  get hyperliquidOpenInterest(): HyperliquidOpenInterest {
    return (this.#hyperliquidOpenInterest ??= new HyperliquidOpenInterest(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid venue-native L2 order book snapshots. Native Hyperliquid source snapshots are
   * capped at 20 levels per side; use the full-depth L2 routes for full-depth aggregated L2.
   */
  get hyperliquidOrderBook(): HyperliquidOrderBook {
    return (this.#hyperliquidOrderBook ??= new HyperliquidOrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Order lifecycle events for Hyperliquid perpetuals: placements, cancellations, fills, and TP/SL
   * triggers.
   */
  get hyperliquidOrders(): HyperliquidOrders {
    return (this.#hyperliquidOrders ??= new HyperliquidOrders(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Every listed Hyperliquid core perp over a trailing window in one response: open interest
   * change, taker flow, liquidations and typical moves. Build, Pro, Scale and Enterprise plans.
   */
  get hyperliquidPositioning(): HyperliquidPositioning {
    return (this.#hyperliquidPositioning ??= new HyperliquidPositioning(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid core perpetual positions by wallet address: current and as-of positions, account
   * summaries, hourly history, the position change log, the funding each position paid or received,
   * and market-wide listings. Change log from May 25, 2025 15:00 UTC; hourly history from June 7,
   * 2026 18:00 UTC; funding payments from September 27, 2025 10:00 UTC; live snapshots every 5
   * minutes.
   */
  get hyperliquidPositions(): HyperliquidPositions {
    return (this.#hyperliquidPositions ??= new HyperliquidPositions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid Spot pair, order book, trade, reconstruction, TWAP, and freshness routes.
   */
  get hyperliquidSpot(): HyperliquidSpot {
    return (this.#hyperliquidSpot ??= new HyperliquidSpot(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * OHLCV candles for spot pairs (1m base, rolled up on demand).
   */
  get hyperliquidSpotCandles(): HyperliquidSpotCandles {
    return (this.#hyperliquidSpotCandles ??= new HyperliquidSpotCandles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get hyperliquidSpotOrderBook(): HyperliquidSpotOrderBook {
    return (this.#hyperliquidSpotOrderBook ??= new HyperliquidSpotOrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Why a Hyperliquid core market traded, per interval: volume by intent (opens, profit taken,
   * stops, flips), market-maker volume, and the aggregate position and flow of the market's winners
   * and losers. Build, Pro, Scale and Enterprise plans.
   */
  get hyperliquidTradeIntent(): HyperliquidTradeIntent {
    return (this.#hyperliquidTradeIntent ??= new HyperliquidTradeIntent(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Hyperliquid historical trade/fill data with full execution details. Every core trade from
   * 2025-03-22 10:48 UTC; earlier trades back to 2023-04-15 are capped per wallet.
   */
  get hyperliquidTrades(): HyperliquidTrades {
    return (this.#hyperliquidTrades ??= new HyperliquidTrades(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * USDC entering and leaving HyperCore: Arbitrum bridge deposits and withdrawals, and transfers to
   * and from HyperEVM, as events and as totals per interval. Build, Pro, Scale and Enterprise
   * plans.
   */
  get hyperliquidUsdcFlows(): HyperliquidUsdcFlows {
    return (this.#hyperliquidUsdcFlows ??= new HyperliquidUsdcFlows(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Wallet behavioral metrics for Hyperliquid perpetuals: per-wallet profiles and filtered wallet
   * lists.
   */
  get hyperliquidWallets(): HyperliquidWallets {
    return (this.#hyperliquidWallets ??= new HyperliquidWallets(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Deprecated endpoints that default to Hyperliquid. Use the exchange-specific endpoints
   * (`/v1/hyperliquid/*`, `/v1/lighter/*`, `/v1/hyperliquid/hip3/*`) instead.
   */
  get legacy(): Legacy {
    return (this.#legacy ??= new Legacy(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter OHLCV candle data. Intervals: 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w. Data from August 2025.
   */
  get lighterCandles(): LighterCandles {
    return (this.#lighterCandles ??= new LighterCandles(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter convenience endpoints: freshness, summary, and price history.
   */
  get lighterConvenience(): LighterConvenience {
    return (this.#lighterConvenience ??= new LighterConvenience(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter funding rate history. Data from August 2025.
   */
  get lighterFunding(): LighterFunding {
    return (this.#lighterFunding ??= new LighterFunding(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter available trading instruments and their specifications.
   */
  get lighterInstruments(): LighterInstruments {
    return (this.#lighterInstruments ??= new LighterInstruments(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Individual order-level (L3) orderbook data for Lighter. Data from March 2026.
   */
  get lighterL3OrderBook(): LighterL3OrderBook {
    return (this.#lighterL3OrderBook ??= new LighterL3OrderBook(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter liquidation events and aggregated liquidation volume from the start of live capture.
   */
  get lighterLiquidations(): LighterLiquidations {
    return (this.#lighterLiquidations ??= new LighterLiquidations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain OHLCV candles derived from canonical trades from June 26, 2026.
   * Intervals: 1m, 5m, 15m, 30m, 1h, 4h, 1d, 1w. The route answers with an error until candles are
   * enabled for this deployment.
   */
  get lighterOnRobinhoodChainCandles(): LighterOnRobinhoodChainCandles {
    return (this.#lighterOnRobinhoodChainCandles ??= new LighterOnRobinhoodChainCandles(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain convenience endpoints: freshness, summary, and price history.
   */
  get lighterOnRobinhoodChainConvenience(): LighterOnRobinhoodChainConvenience {
    return (this.#lighterOnRobinhoodChainConvenience ??= new LighterOnRobinhoodChainConvenience(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain funding rate history for perpetual markets from August 22, 2026
   * 18:43 UTC.
   */
  get lighterOnRobinhoodChainFunding(): LighterOnRobinhoodChainFunding {
    return (this.#lighterOnRobinhoodChainFunding ??= new LighterOnRobinhoodChainFunding(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain is the second Lighter deployment. Perpetual symbols are uppercase
   * (BTC); spot pairs are dashed (AAPL-USDG). Symbols can match Lighter mainnet symbols but name
   * different markets.
   */
  get lighterOnRobinhoodChainInstruments(): LighterOnRobinhoodChainInstruments {
    return (this.#lighterOnRobinhoodChainInstruments ??= new LighterOnRobinhoodChainInstruments(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain liquidation events and aggregated liquidation volume from June 26,
   * 2026 20:10:26 UTC. Rows from before live capture began on August 22, 2026 carry `source:
   * "bucket"` and an empty `raw_json`, and live-captured rows carry `source: "ws"` and the venue's
   * raw JSON. The earlier rows were backfilled from the venue's finalized export.
   */
  get lighterOnRobinhoodChainLiquidations(): LighterOnRobinhoodChainLiquidations {
    return (this.#lighterOnRobinhoodChainLiquidations ??= new LighterOnRobinhoodChainLiquidations(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain open interest for perpetual markets from August 22, 2026 18:43 UTC.
   */
  get lighterOnRobinhoodChainOpenInterest(): LighterOnRobinhoodChainOpenInterest {
    return (this.#lighterOnRobinhoodChainOpenInterest ??= new LighterOnRobinhoodChainOpenInterest(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain L2 order book snapshots and history from August 22, 2026 18:43 UTC.
   * L3 order-level data is not captured on this deployment.
   */
  get lighterOnRobinhoodChainOrderBook(): LighterOnRobinhoodChainOrderBook {
    return (this.#lighterOnRobinhoodChainOrderBook ??= new LighterOnRobinhoodChainOrderBook(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain account positions by account index: current and as-of positions,
   * hourly history, the position change log, and market-wide listings. Change log and hourly
   * history from June 26, 2026; live snapshots every 2 minutes. Quoted and settled in USDG.
   */
  get lighterOnRobinhoodChainPositions(): LighterOnRobinhoodChainPositions {
    return (this.#lighterOnRobinhoodChainPositions ??= new LighterOnRobinhoodChainPositions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter on Robinhood Chain trade history from the venue launch on June 26, 2026 20:10:26 UTC.
   * History is canonical up to `meta.finalized_through`, about a day behind; `/recent` serves the
   * preliminary tier.
   */
  get lighterOnRobinhoodChainTrades(): LighterOnRobinhoodChainTrades {
    return (this.#lighterOnRobinhoodChainTrades ??= new LighterOnRobinhoodChainTrades(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter historical open interest data. Data from August 2025.
   */
  get lighterOpenInterest(): LighterOpenInterest {
    return (this.#lighterOpenInterest ??= new LighterOpenInterest(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Lighter L2 order book snapshots with configurable granularity. Checkpoint history starts
   * January 29, 2026; 30s/10s/1s start January 30, 2026; tick reconstruction available.
   */
  get lighterOrderBook(): LighterOrderBook {
    return (this.#lighterOrderBook ??= new LighterOrderBook(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter mainnet account positions by account index: current and as-of positions, hourly
   * history, the position change log, market-wide listings, and an L1 address resolver. Change log
   * and hourly history from January 17, 2025; live snapshots every 2 minutes.
   */
  get lighterPositions(): LighterPositions {
    return (this.#lighterPositions ??= new LighterPositions(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Lighter historical fill data across more than 200 markets. Served history begins January 17,
   * 2025, with exact starts varying by market.
   */
  get lighterTrades(): LighterTrades {
    return (this.#lighterTrades ??= new LighterTrades(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Main-line sports odds (moneyline, spread and total) for canonical events matched across venues,
   * with each venue's own price, its implied probability, decimal and American odds, and the
   * fee-adjusted price. Current state, the state at an instant, and every recorded change over a
   * window. Every plan, Free included.
   */
  get sportsOddsApi(): SportsOddsApi {
    return (this.#sportsOddsApi ??= new SportsOddsApi(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Health checks and system status
   */
  get system(): System {
    return (this.#system ??= new System(this.#rawClient, this.#servers));
  }

  /**
   * SIWE authentication for existing wallet accounts and autonomous paid wallet access via x402.
   * Standard Free accounts are created through the browser signup flow.
   */
  get web3Authentication(): Web3Authentication {
    return (this.#web3Authentication ??= new Web3Authentication(this.#rawClient, this.#servers));
  }

  /**
   * The served webhook event catalog and what a plan allows. Read these before creating anything:
   * the catalog is what a subscription is validated against, and the limits report is read from the
   * same place the caps are enforced from.
   */
  get webhooksCatalogAndLimits(): WebhooksCatalogAndLimits {
    return (this.#webhooksCatalogAndLimits ??= new WebhooksCatalogAndLimits(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * The delivery log for an endpoint, and repeating a delivery that has already been attempted.
   */
  get webhooksDeliveries(): WebhooksDeliveries {
    return (this.#webhooksDeliveries ??= new WebhooksDeliveries(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Delivery destinations, their signing secrets and their health. A secret is returned when an
   * endpoint is created and when it is rotated, and never on a list.
   */
  get webhooksEndpoints(): WebhooksEndpoints {
    return (this.#webhooksEndpoints ??= new WebhooksEndpoints(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Evaluate a would-be subscription against history before creating it. Nothing is stored and no
   * delivery is sent. Available on every plan, including Free.
   */
  get webhooksPreviews(): WebhooksPreviews {
    return (this.#webhooksPreviews ??= new WebhooksPreviews(this.#rawClient, this.#servers, this.#auth));
  }

  /**
   * Rules: one event type and one configuration delivered to one endpoint, including the pause
   * state a rule carries and the routes that clear it.
   */
  get webhooksSubscriptions(): WebhooksSubscriptions {
    return (this.#webhooksSubscriptions ??= new WebhooksSubscriptions(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  /**
   * Wallets that address scoped event types report on. Only a wallet on this list may be named in a
   * subscription configuration.
   */
  get webhooksWatchedAddresses(): WebhooksWatchedAddresses {
    return (this.#webhooksWatchedAddresses ??= new WebhooksWatchedAddresses(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }
}
