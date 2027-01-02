import type { PriceSeries } from '@/lib/yahooFinance'

/** Each holding row for preset portfolios. Shared across all preset files. */
export interface PresetHolding {
  ticker: string
  weightPct: number
  blurb: string
}

export type RebalanceSchedule = 'none' | 'quarterly' | 'annual'

export interface PresetDefinition {
  id: string
  region: 'us' | 'ca'
  /** When true, NAV is reported in CAD (uses CAD/USD conversion for US-denominated sleeves). */
  cadDenominated: boolean
  rebalanceSchedule: RebalanceSchedule
  holdings: PresetHolding[]
  /** Per-preset stable cache invariants (e.g. synthetic-series version, proxy notes). */
  extraCacheKeyTags: readonly string[]
  /** Yahoo symbol for the comparison line on this preset's chart. Defaults to SPY (or its CAD proxy) when unset. */
  benchmarkSymbol?: string
  /** Weighted distribution yield estimate shown on the portfolio detail page. */
  estimatedDistributionYieldPct?: number
  /** Date used for the distribution-yield estimate. */
  distributionYieldAsOf?: string
}

/** Σ wᵢβᵢ with weights as fractions */
export type RatedHolding = PresetHolding & { beta: number | null }

export function weightedBeta(holdings: RatedHolding[]): number | null {
  if (holdings.some(h => h.beta == null)) return null
  return holdings.reduce((s, h) => s + (h.weightPct / 100) * h.beta!, 0)
}

export function presetSymbols(p: PresetDefinition): string[] {
  return p.holdings.map((h) => h.ticker.toUpperCase())
}

export function presetWeights(p: PresetDefinition): number[] {
  return p.holdings.map((h) => h.weightPct / 100)
}

// -------------------- Preset IDs --------------------
export const US_5_4_3_2_1_PRESET_ID = 'us-5-4-3-2-1-v7'
export const US_PREMIA_STACK_PRESET_ID = 'us-premia-stack-v3'
export const US_INTL_PRESET_ID = 'us-intl-v2'
export const US_ADVANCED_PRESET_ID = 'us-advanced-v2'
export const US_CORE_BH_PRESET_ID = 'us-core-bh-v4'
export const US_FACTOR_GROWTH_VALUE_PRESET_ID = 'us-factor-growth-value-v1'
export const CA_INTL_PRESET_ID = 'ca-intl-v12'
export const CA_CORE_BH_PRESET_ID = 'ca-core-bh-v6'
export const CA_SSO_DGLM_RGBM_ARB_PRESET_ID = 'ca-sso-dglm-rgbm-arb-v4'
export const US_ALPHA_STACK_PRESET_ID = 'us-alpha-stack-v8'
export const CA_ALPHA_STACK_PRESET_ID = 'ca-alpha-stack-v7'
export const CA_FACTOR_FCMO_PRESET_ID = 'ca-factor-fcmo-v4'
export const CA_FACTOR_GROWTH_VALUE_PRESET_ID = 'ca-factor-growth-value-v1'
export const US_LONG_SHORT_EQUITY_PRESET_ID = 'us-long-short-equity-v2'
export const US_ALPHA_FLAGSHIP_PRESET_ID = 'us-alpha-flagship-v3'
export const CA_ALPHA_FLAGSHIP_PRESET_ID = 'ca-alpha-flagship-v7'
export const US_PERSONAL_PRESET_ID = 'us-personal-v2'
export const CA_PERSONAL_PRESET_ID = 'ca-personal-v3'
export const US_FOUR_ALPHA_QUADRANTS_PRESET_ID = 'us-four-alpha-quadrants-v4'
export const CA_FOUR_ALPHA_QUADRANTS_PRESET_ID = 'ca-four-alpha-quadrants-v5'
export const US_BOND_ALT_PRESET_ID = 'us-bond-alt-v2'
export const CA_BOND_ALT_PRESET_ID = 'ca-bond-alt-v2'
export const US_SIXTY_FORTY_PRESET_ID = 'us-sixty-forty-v4'
export const CA_SIXTY_FORTY_PRESET_ID = 'ca-sixty-forty-v2'
export const CA_GRANDMAS_PORTFOLIO_PRESET_ID = 'ca-grandmas-portfolio-v2'
// Bump when the holdings change so every range gets a distinct preset-chart cache entry.
export const CA_DIVIDENDS_PRESET_ID = 'ca-dividends-v2'
export const CA_LOW_BETA_INCOME_PRESET_ID = 'ca-low-beta-income-v1'
export const CA_LOW_CORRELATION_PRESET_ID = 'ca-low-correlation-v7'
export const US_LOW_CORRELATION_PRESET_ID = 'us-low-correlation-v5'
export const US_LIMIT_DRAWDOWNS_PRESET_ID = 'us-limit-drawdowns-v2'
export const CA_LIMIT_DRAWDOWNS_PRESET_ID = 'ca-limit-drawdowns-v2'

// -------------------- Holdings --------------------
const catastropheBondBlurb =
  'Catastrophe bonds typically yield well above Treasury bills because investors take on disaster risk. Their returns tend to move independently of the rest of the portfolio.'

export const usInternationalHoldings: PresetHolding[] = [
  { ticker: 'ORR', weightPct: 20, blurb: 'Lower-beta diversifier.' },
  { ticker: 'SSO', weightPct: 20, blurb: '2× S&P 500 — leveraged core beta.' },
  { ticker: 'FLSP', weightPct: 15, blurb: 'Risk premia sleeve.' },
  { ticker: 'NTSD', weightPct: 15, blurb: '90/60 U.S. large-cap + EAFE-style intl (capital-efficient core sleeve).' },
  { ticker: 'CLSE', weightPct: 10, blurb: 'US long/short equity.' },
  { ticker: 'MATE', weightPct: 10, blurb: 'Managed futures sleeve (charts may proxy pre-history with RSST).' },
  { ticker: 'RSSY', weightPct: 10, blurb: 'Systematic futures yield (carry) sleeve.' },
]

export const usAdvancedHoldings: PresetHolding[] = [
  { ticker: 'NTSD', weightPct: 10, blurb: '90/60 U.S. large-cap + EAFE-style intl (capital-efficient core).' },
  { ticker: 'UPRO', weightPct: 5, blurb: '3× daily S&P 500 (reset path risk).' },
  { ticker: 'SSO', weightPct: 12.5, blurb: '2× S&P 500 — leveraged core beta.' },
  { ticker: 'MATE', weightPct: 12.5, blurb: 'Managed futures sleeve (charts may proxy pre-history with RSST).' },
  { ticker: 'RSSY', weightPct: 2.5, blurb: 'Systematic futures yield (carry) sleeve.' },
  { ticker: 'ORR', weightPct: 27.5, blurb: 'Fundamental stock selection across global long and short positions.' },
  { ticker: 'FLSP', weightPct: 12.5, blurb: 'Risk premia sleeve.' },
  { ticker: 'IALT', weightPct: 12.5, blurb: 'Multi-strategy alternatives sleeve.' },
  { ticker: 'CAOS', weightPct: 5, blurb: 'S&P 500 options can offset losses during sharp equity sell-offs.' },
]

export const usCoreBuyHoldHoldings: PresetHolding[] = [
  { ticker: 'VFLO', weightPct: 20, blurb: 'US large-cap cash cows (VictoryShares).' },
  { ticker: 'CLSE', weightPct: 20, blurb: 'Net-long US long/short equity sleeve (Convergence).' },
  { ticker: 'QQQ', weightPct: 30, blurb: 'Nasdaq-100 exposure.' },
  { ticker: 'SPMO', weightPct: 30, blurb: 'S&P 500 momentum factor.' },
]

export const usFactorGrowthValueHoldings: PresetHolding[] = [
  { ticker: 'QLD', weightPct: 20, blurb: 'Growth. Targets twice the daily return of the Nasdaq-100 before fees and expenses.' },
  { ticker: 'ORR', weightPct: 20, blurb: 'Value side. Global long/short equity adds a lower-beta stock-selection sleeve.' },
  { ticker: 'VFLO', weightPct: 20, blurb: 'Value. U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 20, blurb: 'Value. Active U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'COPY', weightPct: 20, blurb: 'Value. U.S. and foreign stocks selected for valuation and backed by insider buying or company buybacks.' },
]


export const caInternationalHoldings: PresetHolding[] = [
  { ticker: 'SSO', weightPct: 15, blurb: 'Targets twice the daily return of the S&P 500.' },
  { ticker: 'HEQL.TO', weightPct: 10, blurb: 'Targets 1.25× global equity exposure across Canada, the U.S. and international markets.' },
  { ticker: 'QQQL.TO', weightPct: 5, blurb: 'Targets 1.25× Nasdaq-100 exposure without currency hedging.' },
  { ticker: 'PFLS.TO', weightPct: 10, blurb: 'Global long/short equity with moderate net exposure.' },
  { ticker: 'ATSX.TO', weightPct: 20, blurb: 'Canadian long/short equity with 150% long and 50% short exposure.' },
  { ticker: 'ORR', weightPct: 25, blurb: 'Global long/short equity based on fundamental stock selection.' },
  { ticker: 'PFAE.TO', weightPct: 15, blurb: 'Canadian long/short equity with 130% long and 30% short exposure.' },
]

export const caCoreBuyHoldHoldings: PresetHolding[] = [
  { ticker: 'USSL.TO', weightPct: 35, blurb: '1.25× S&P 500 (charts: 1.25× VFV.TO TR + Canadian borrow on extra 0.25× notional; unhedged S&P proxy for this sleeve).' },
  { ticker: 'QQQL.TO', weightPct: 30, blurb: '1.25× Nasdaq-100 (charts: 1.25× ZQQ.TO total return in CAD + Canadian borrow on extra 0.25× notional).' },
  { ticker: 'ZLB.TO', weightPct: 20, blurb: 'BMO Low Volatility Canadian Equity.' },
  { ticker: 'PFLS.TO', weightPct: 15, blurb: 'Long/short equity (~160% / ~100% gross).' },
]

/** Buy-and-hold with Canadian and U.S. momentum, global growth, low volatility and value. */
export const caFactorFcmoHoldings: PresetHolding[] = [
  { ticker: 'FINN.NE', weightPct: 20, blurb: 'Fidelity Global Innovators ETF — Mark Schmehl\'s concentrated, actively managed global momentum sleeve, benchmarked to the Nasdaq Composite.' },
  { ticker: 'FCMO.NE', weightPct: 10, blurb: 'Fidelity U.S. Momentum ETF, a 100-stock U.S. large-cap momentum factor rebalanced quarterly.' },
  { ticker: 'FCCM.NE', weightPct: 10, blurb: 'Fidelity Canadian Momentum ETF selects Canadian large-cap stocks with strong momentum signals.' },
  { ticker: 'QQQL.TO', weightPct: 15, blurb: '1.25× Nasdaq-100 (charts: 1.25× ZQQ.TO total return in CAD + Canadian borrow on extra 0.25× notional).' },
  { ticker: 'ZLB.TO', weightPct: 25, blurb: 'BMO Low Volatility Canadian Equity, a defensive low-beta anchor.' },
  { ticker: 'VFLO', weightPct: 20, blurb: 'Large-cap free-cash-flow quality tilt — value factor via high-FCF yield selection.' },
]

export const caFactorGrowthValueHoldings: PresetHolding[] = [
  { ticker: 'QQQL.TO', weightPct: 30, blurb: 'Growth. Enhanced Nasdaq-100 exposure at about 1.25×.' },
  { ticker: 'FINN.NE', weightPct: 20, blurb: 'Growth. Active global equity focused on innovative companies.' },
  { ticker: 'ORR', weightPct: 20, blurb: 'Value side. Global long/short equity adds a lower-beta stock-selection sleeve.' },
  { ticker: 'VFLO', weightPct: 15, blurb: 'Value. U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 15, blurb: 'Value. Active U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
]

/** Quarterly rebalance with global macro, trend following and multi-strategy alternatives. */
export const usAlphaStackHoldings: PresetHolding[] = [
  { ticker: 'DBMF', weightPct: 15, blurb: 'Replicates managed futures strategies with long and short positions across stocks, bonds, currencies and commodities.' },
  { ticker: 'ASGM', weightPct: 10, blurb: 'Global equities paired with systematic macro trades across stocks, rates, currencies and commodities.' },
  { ticker: 'MATE', weightPct: 15, blurb: 'Return-stacked 100% S&P 500 + 100% managed futures.' },
  { ticker: 'SSO', weightPct: 25, blurb: 'Targets twice the daily return of the S&P 500.' },
  { ticker: 'IALT', weightPct: 35, blurb: 'Systematic alternatives across equity, credit and macro strategies.' },
]

/** Annual rebalance with a 2× equity core and four alternatives sleeves. */
export const usPremiaStackHoldings: PresetHolding[] = [
  { ticker: 'SSO', weightPct: 25, blurb: 'Targets twice the daily return of the S&P 500.' },
  { ticker: 'QLD', weightPct: 10, blurb: 'Targets twice the daily return of the Nasdaq-100.' },
  { ticker: 'IALT', weightPct: 20, blurb: 'Systematic alternatives across equity, credit and macro strategies.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short equity and style premia sleeve.' },
  { ticker: 'ILS', weightPct: 15, blurb: catastropheBondBlurb },
  { ticker: 'DBMF', weightPct: 15, blurb: 'Managed futures across equities, rates, currencies and commodities.' },
  { ticker: 'VIRT', weightPct: 5, blurb: 'Virtu Financial earns trading spreads as a market maker. Higher trading volume can lift earnings during volatile markets.' },
]

/** 35 / 20 / 15 / 20 / 10 annual-rebalance: USSL + QQQL leveraged core, FINN concentrated momentum, managed futures, market-neutral. */
export const caAlphaStackHoldings: PresetHolding[] = [
  { ticker: 'USSL.TO', weightPct: 35, blurb: '1.25x S&P 500 (proxied via 1.25x VFV.TO in CAD).' },
  { ticker: 'QQQL.TO', weightPct: 20, blurb: '1.25x Nasdaq-100 — tech growth tilt alongside S&P 500 core.' },
  { ticker: 'FINN.NE', weightPct: 15, blurb: 'Fidelity Global Innovators ETF — concentrated, actively managed global momentum sleeve run by Mark Schmehl.' },
  { ticker: 'DGLM.TO', weightPct: 20, blurb: 'Systematic global macro managed futures sleeve.' },
  { ticker: 'PFMN.TO', weightPct: 10, blurb: 'Market-neutral long/short equity.' },
]

/** Quarterly rebalance across five sleeves with 35 / 25 / 20 / 15 / 5 target weights. */
export const us54321Holdings: PresetHolding[] = [
  { ticker: 'MATE', weightPct: 35, blurb: 'U.S. large-cap equity stacked with trend-following managed futures.' },
  { ticker: 'GDE', weightPct: 15, blurb: 'U.S. equity plus a gold futures overlay in the inflation sleeve.' },
  { ticker: 'XLE', weightPct: 10, blurb: 'U.S. energy producers add exposure to oil and gas prices alongside GDE.' },
  { ticker: 'SSO', weightPct: 10, blurb: '2x daily S&P 500 exposure in the equity and income sleeve.' },
  { ticker: 'CLOA', weightPct: 5, blurb: 'AAA CLOs provide floating-rate credit income.' },
  { ticker: 'ILS', weightPct: 5, blurb: catastropheBondBlurb },
  { ticker: 'ORR', weightPct: 15, blurb: 'Global long/short equity based on fundamental stock selection.' },
  { ticker: 'ZROZ', weightPct: 5, blurb: 'Long-duration zero-coupon Treasuries are the deflation hedge.' },
]

/** Buy-and-hold model with leveraged S&P 500 exposure and three long/short strategies. */
export const usLongShortEquityHoldings: PresetHolding[] = [
  { ticker: 'GATR', weightPct: 20, blurb: 'Long/short equity focused on small- and mid-cap stocks, with a net-long bias and a tilt toward financials.' },
  { ticker: 'CLSE', weightPct: 30, blurb: 'Systematic U.S. long/short equity with a net-long bias.' },
  { ticker: 'ORR', weightPct: 30, blurb: 'Global long/short equity based on fundamental stock selection.' },
  { ticker: 'SSO', weightPct: 20, blurb: '2× daily S&P 500 exposure raises equity beta.' },
]

export const caSsoDglmRgbmArbHoldings: PresetHolding[] = [
  { ticker: 'SSO', weightPct: 30, blurb: 'Targets twice the daily return of the S&P 500.' },
  { ticker: 'RSSY', weightPct: 10, blurb: 'Return-stacked equity + systematic futures yield (carry) sleeve.' },
  { ticker: 'MATE', weightPct: 10, blurb: 'Return-stacked 100% S&P 500 + 100% managed futures.' },
  { ticker: 'DGLM.TO', weightPct: 15, blurb: 'Systematic global macro alternatives sleeve.' },
  { ticker: 'RGBM.TO', weightPct: 10, blurb: 'Return-stacked global balanced + macro sleeve.' },
  { ticker: 'ARB.TO', weightPct: 15, blurb: 'Event-driven merger/SPAC arbitrage diversifier.' },
  { ticker: 'ASGM', weightPct: 10, blurb: 'Global equities paired with systematic macro trades across stocks, rates, currencies and commodities.' },
]

export const usPersonalHoldings: PresetHolding[] = [
  { ticker: 'SSO', weightPct: 10, blurb: 'Targets twice the daily return of the S&P 500.' },
  { ticker: 'QLD', weightPct: 5, blurb: 'Targets twice the daily return of the Nasdaq-100.' },
  { ticker: 'ORR', weightPct: 30, blurb: 'Fundamental stock selection across global long and short positions.' },
  { ticker: 'CLSE', weightPct: 10, blurb: 'Systematic U.S. long/short equity with a net-long bias.' },
  { ticker: 'VFLO', weightPct: 20, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 10, blurb: 'U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'MATE', weightPct: 15, blurb: 'U.S. large-cap stocks paired with trend-following managed futures.' },
]

export const caPersonalHoldings: PresetHolding[] = [
  { ticker: 'USSL.TO', weightPct: 10, blurb: 'Targets 1.25× S&P 500 exposure without currency hedging.' },
  { ticker: 'HEQL.TO', weightPct: 10, blurb: 'Targets 1.25× global equity exposure across Canada, the U.S. and international markets.' },
  { ticker: 'ORR', weightPct: 20, blurb: 'Fundamental stock selection across global long and short positions.' },
  { ticker: 'PFAE.TO', weightPct: 10, blurb: 'Canadian long/short equity with 130% long and 30% short exposure.' },
  { ticker: 'FINN.NE', weightPct: 20, blurb: 'Fidelity Global Innovators ETF invests in companies developing or adopting new technologies.' },
  { ticker: 'VFLO', weightPct: 10, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'MATE', weightPct: 10, blurb: 'U.S. large-cap stocks paired with trend-following managed futures.' },
  { ticker: 'RNIN', weightPct: 10, blurb: 'U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
]

export const usAlphaFlagshipHoldings: PresetHolding[] = [
  { ticker: 'VFLO', weightPct: 20, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 15, blurb: 'U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'ORR', weightPct: 25, blurb: 'Fundamental stock selection across global long and short positions.' },
  { ticker: 'CLSE', weightPct: 5, blurb: 'Systematic U.S. long/short equity with a net-long bias.' },
  { ticker: 'MATE', weightPct: 15, blurb: 'U.S. large-cap stocks paired with trend-following managed futures.' },
  { ticker: 'QLD', weightPct: 15, blurb: 'Targets twice the daily return of the Nasdaq-100 before fees and expenses.' },
  { ticker: 'ILS', weightPct: 5, blurb: catastropheBondBlurb },
]

export const caAlphaFlagshipHoldings: PresetHolding[] = [
  { ticker: 'VFLO', weightPct: 20, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'FINN.NE', weightPct: 25, blurb: 'Fidelity Global Innovators ETF invests in companies developing or adopting new technologies.' },
  { ticker: 'ORR', weightPct: 20, blurb: 'Fundamental stock selection across global long and short positions.' },
  { ticker: 'USSL.TO', weightPct: 15, blurb: 'Targets 1.25× S&P 500 exposure without currency hedging.' },
  { ticker: 'CLSE', weightPct: 10, blurb: 'Systematic U.S. long/short equity with a net-long bias.' },
  { ticker: 'MATE', weightPct: 10, blurb: 'U.S. large-cap stocks paired with trend-following managed futures.' },
]

/**
 * 4 Alpha Quadrants (US), annual rebalance: four 25% sleeves, each pairing a shared
 * growth-beta engine with a distinct alpha source.
 */
export const usFourAlphaQuadrantsHoldings: PresetHolding[] = [
  { ticker: 'ORR', weightPct: 20, blurb: '[Alpha] Fundamental stock selection across global long and short positions.' },
  { ticker: 'SSO', weightPct: 10, blurb: '[Growth] Twice the daily S&P 500 return. The portfolio pairs 5% with long/short equity and 5% with managed futures.' },
  { ticker: 'SPMO', weightPct: 10, blurb: '[Growth] S&P 500 stocks with strong price momentum.' },
  { ticker: 'VFLO', weightPct: 7.5, blurb: '[Alpha] U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 7.5, blurb: '[Alpha] U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'TQQQ', weightPct: 5, blurb: '[Growth] 3× daily Nasdaq-100 exposure paired with the systematic premia sleeve.' },
  { ticker: 'FLSP', weightPct: 10, blurb: '[Alpha] Systematic long/short equity and style premia sleeve.' },
  { ticker: 'IALT', weightPct: 10, blurb: '[Alpha] Systematic multi-strategy alternatives sleeve, carry and premia complement to FLSP.' },
  { ticker: 'MATE', weightPct: 10, blurb: '[Growth + Alpha] S&P 500 exposure paired with trend-following managed futures.' },
  { ticker: 'ASGM', weightPct: 10, blurb: '[Growth + Alpha] Global stocks paired with systematic macro futures across markets.' },
]

/**
 * 4 Alpha Quadrants (Canada), annual rebalance, CAD-denominated: four 25% sleeves using
 * Canadian-listed funds for momentum, plus US-listed long/short, value, and leveraged sleeves
 * converted to CAD, with catastrophe bonds in the premia sleeve.
 */
export const caFourAlphaQuadrantsHoldings: PresetHolding[] = [
  { ticker: 'ORR', weightPct: 15, blurb: '[Alpha] Global long/short equity based on fundamental stock selection.' },
  { ticker: 'SSO', weightPct: 20, blurb: '[Growth] Twice the daily S&P 500 return. The portfolio pairs 10% with long/short equity and 10% with managed futures.' },
  { ticker: 'FCMO.NE', weightPct: 20, blurb: '[Growth] Fidelity U.S. Momentum ETF, Canadian-listed momentum growth engine for this quadrant.' },
  { ticker: 'VFLO', weightPct: 5, blurb: '[Alpha] Large-cap free-cash-flow value tilt, factor-premia alpha alongside momentum.' },
  { ticker: 'TQQQ', weightPct: 5, blurb: '[Growth] 3× daily Nasdaq-100 exposure paired with the systematic premia sleeve.' },
  { ticker: 'FLSP', weightPct: 10, blurb: '[Alpha] Systematic long/short equity and style premia sleeve.' },
  { ticker: 'PFMN.TO', weightPct: 5, blurb: '[Alpha] Market-neutral long/short equity, beta-neutral premia complement to FLSP.' },
  { ticker: 'ILS', weightPct: 5, blurb: `[Alpha] ${catastropheBondBlurb}` },
  { ticker: 'MATE', weightPct: 5, blurb: '[Growth + Alpha] S&P 500 exposure paired with trend-following managed futures.' },
  { ticker: 'ASGM', weightPct: 5, blurb: '[Growth + Alpha] Global stocks paired with systematic macro futures across markets.' },
  { ticker: 'DBMF', weightPct: 5, blurb: '[Alpha] Long and short futures positions across equities, bonds, currencies and commodities.' },
]

/** 10 / 10 / 25 / 20 / 25 / 10 buy-and-hold: non-equity-directional strategies, benchmarked against AGG (US Total Bond Market) instead of SPY. DBMF and FLSP anchor trend and premia while merger arbitrage, alternatives, AAA CLOs, and catastrophe bonds diversify their return sources. */
export const usBondAltHoldings: PresetHolding[] = [
  { ticker: 'DBMF', weightPct: 10, blurb: 'iMGP diversified trend-following managed futures, flat-to-positive in sustained equity drawdowns.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short equity and style premia, value, carry, and momentum harvested market-neutral.' },
  { ticker: 'MRGR', weightPct: 25, blurb: 'Merger arbitrage, a shallow-drawdown event-driven diversifier with a long track record since 2013.' },
  { ticker: 'IALT', weightPct: 20, blurb: 'Systematic multi-strategy alternatives sleeve blending trend and premia with a shallower realized drawdown.' },
  { ticker: 'JAAA', weightPct: 25, blurb: 'AAA-rated CLO floating-rate credit, bond-like income with minimal duration or equity risk.' },
  { ticker: 'ILS', weightPct: 10, blurb: catastropheBondBlurb },
]

/** Buy-and-hold mix of low-beta alternatives, Canadian convertible bonds, and catastrophe bonds, benchmarked against XBB.TO. */
export const caBondAltHoldings: PresetHolding[] = [
  { ticker: 'DBMF', weightPct: 15, blurb: 'iMGP diversified trend-following managed futures, flat-to-positive in sustained equity drawdowns.' },
  { ticker: 'FLSP', weightPct: 15, blurb: 'Systematic long/short equity and style premia, value, carry, and momentum harvested market-neutral.' },
  { ticker: 'PFMN.TO', weightPct: 20, blurb: 'Market-neutral long/short equity, a beta-neutral premia complement to the trend and carry sleeves.' },
  { ticker: 'ARB.TO', weightPct: 15, blurb: 'Event-driven merger and SPAC arbitrage, retained as a low-beta diversifier.' },
  { ticker: 'PFLS.TO', weightPct: 10, blurb: 'Global long/short equity with moderate net exposure, a Canadian-listed diversifier alongside the market-neutral and arbitrage sleeves.' },
  { ticker: 'CVD.TO', weightPct: 15, blurb: 'Canadian convertible bonds, an income sleeve with lower duration than broad bond funds.' },
  { ticker: 'ILS', weightPct: 10, blurb: catastropheBondBlurb },
]

/** Buy-and-hold portfolio benchmarked against AOR. */
export const usSixtyFortyHoldings: PresetHolding[] = [
  { ticker: 'MATE', weightPct: 10, blurb: 'S&P 500 exposure paired with trend-following managed futures.' },
  { ticker: 'ASGM', weightPct: 10, blurb: 'Global equities paired with systematic macro trades across stocks, rates, currencies and commodities.' },
  { ticker: 'VFLO', weightPct: 5, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 10, blurb: 'U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'CLSE', weightPct: 10, blurb: 'Systematic U.S. long/short equity with a net-long bias.' },
  { ticker: 'ORR', weightPct: 20, blurb: 'Global long/short equity based on fundamental stock selection.' },
  { ticker: 'DBMF', weightPct: 10, blurb: 'iMGP diversified trend-following managed futures, flat-to-positive in sustained equity drawdowns.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short equity and style premia, value, carry, and momentum harvested market-neutral.' },
  { ticker: 'MRGR', weightPct: 10, blurb: 'Merger arbitrage, a shallow-drawdown event-driven diversifier with a long track record since 2013.' },
  { ticker: 'ILS', weightPct: 5, blurb: catastropheBondBlurb },
]

/** Canadian-dollar buy-and-hold portfolio benchmarked against VBAL.TO. */
export const caSixtyFortyHoldings: PresetHolding[] = [
  { ticker: 'MATE', weightPct: 10, blurb: 'S&P 500 exposure paired with trend-following managed futures.' },
  { ticker: 'ASGM', weightPct: 10, blurb: 'Global equities paired with systematic macro trades across stocks, rates, currencies and commodities.' },
  { ticker: 'VFLO', weightPct: 5, blurb: 'U.S. large-cap stocks selected for free cash flow yield.' },
  { ticker: 'RNIN', weightPct: 10, blurb: 'U.S. small- and mid-cap stocks selected for cash flow, profitability and valuation.' },
  { ticker: 'ORR', weightPct: 15, blurb: 'Militia global long/short equity, fundamental stock selection across regions.' },
  { ticker: 'PFLS.TO', weightPct: 10, blurb: 'Global long/short equity with moderate net exposure, a Canadian-listed diversifier with a real track record back to 2020.' },
  { ticker: 'DBMF', weightPct: 10, blurb: 'iMGP diversified trend-following managed futures, flat-to-positive in sustained equity drawdowns.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short equity and style premia, value, carry, and momentum harvested market-neutral.' },
  { ticker: 'ARB.TO', weightPct: 10, blurb: 'Event-driven merger and SPAC arbitrage, a shallow-drawdown diversifier.' },
  { ticker: 'PFMN.TO', weightPct: 10, blurb: 'Market-neutral long/short equity, a Canadian-listed beta-neutral premia complement.' },
]

/** 15 / 10 / 15 / 20 / 10 / 10 / 10 / 10 buy-and-hold, benchmarked against VGRO.TO. A Canadian equity-income and alternatives mix with a 20% long/short core and AAA CLO income sleeve. */
export const caGrandmasPortfolioHoldings: PresetHolding[] = [
  { ticker: 'FINN.NE', weightPct: 15, blurb: 'Fidelity Global Innovators ETF, a concentrated global equity sleeve.' },
  { ticker: 'VFLO', weightPct: 10, blurb: 'Large-cap free-cash-flow value tilt.' },
  { ticker: 'EIT-UN.TO', weightPct: 15, blurb: 'Canoe EIT Income Fund, Canadian equity income.' },
  { ticker: 'PFAE.TO', weightPct: 20, blurb: 'Canadian 130/30 long/short equity with about full-market net exposure.' },
  { ticker: 'PFLS.TO', weightPct: 10, blurb: 'Global long/short equity diversifier.' },
  { ticker: 'PFMN.TO', weightPct: 10, blurb: 'Market-neutral long/short equity.' },
  { ticker: 'ARB.TO', weightPct: 10, blurb: 'Event-driven merger and SPAC arbitrage.' },
  { ticker: 'BAAA.TO', weightPct: 10, blurb: 'AAA CLO floating-rate credit income.' },
]

/** 30 / 15 / 10 / 20 / 10 / 15 buy-and-hold Canadian income portfolio, benchmarked against XBB.TO. ARB.TO and BAAA.TO use their established MRGR and JAAA pre-listing proxies in portfolio charts. */
export const caDividendsHoldings: PresetHolding[] = [
  { ticker: 'EIT-UN.TO', weightPct: 30, blurb: 'Canoe EIT Income Fund, the equity-income core.' },
  { ticker: 'HPR.TO', weightPct: 15, blurb: 'Active preferred-share income, sized below the equity-income core.' },
  { ticker: 'CVD.TO', weightPct: 10, blurb: 'Canadian convertible bonds, income with lower duration than broad bonds.' },
  { ticker: 'HFR.TO', weightPct: 20, blurb: 'Ultra-short investment-grade corporate bonds, a low-duration income sleeve.' },
  { ticker: 'ARB.TO', weightPct: 10, blurb: 'Merger arbitrage, a low-beta event-driven return source.' },
  { ticker: 'BAAA.TO', weightPct: 15, blurb: 'AAA CLO floating-rate income, with JAAA used for pre-listing chart history.' },
]

/** 30 / 15 / 15 / 10 / 30 buy-and-hold Canadian-listed income portfolio, benchmarked against XBB.TO. AAA CLOs and ultra-short investment-grade credit anchor the defensive book, while EIT adds equity income and merger arbitrage diversifies the return sources. The allocation targets a roughly 4.7% distribution yield. */
export const caLowBetaIncomeHoldings: PresetHolding[] = [
  { ticker: 'BAAA.TO', weightPct: 30, blurb: 'AAA CLO floating-rate income, the portfolio’s primary stability anchor, with JAAA used for pre-listing chart history.' },
  { ticker: 'CVD.TO', weightPct: 15, blurb: 'Canadian convertible bonds, a smaller income sleeve with short effective duration and some equity optionality.' },
  { ticker: 'ARB.TO', weightPct: 15, blurb: 'Merger and SPAC arbitrage, a low-beta event-driven income diversifier.' },
  { ticker: 'EIT-UN.TO', weightPct: 10, blurb: 'Canoe EIT Income Fund, a Canadian equity-income closed-end fund with monthly distributions.' },
  { ticker: 'HFR.TO', weightPct: 30, blurb: 'Ultra-short investment-grade corporate bonds with duration generally below one year.' },
]

export const usLimitDrawdownsHoldings: PresetHolding[] = [
  { ticker: 'ORR', weightPct: 45, blurb: 'Global long/short equity. Short positions offset part of the market exposure from the long book.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short positions target value, momentum and carry across markets.' },
  { ticker: 'ILS', weightPct: 10, blurb: 'Catastrophe bonds earn insurance premiums. Covered events can trigger principal losses.' },
  { ticker: 'XLE', weightPct: 20, blurb: 'U.S. energy producers give the portfolio exposure to oil and gas prices.' },
  { ticker: 'KMLM', weightPct: 5, blurb: 'Trend following across commodity, currency and bond futures.' },
  { ticker: 'GLD', weightPct: 10, blurb: 'Physical gold tracks bullion prices less fund expenses.' },
]

export const caLimitDrawdownsHoldings: PresetHolding[] = [
  { ticker: 'ORR', weightPct: 25, blurb: 'Global long/short equity. Short positions offset part of the market exposure from the long book.' },
  { ticker: 'ATSX.TO', weightPct: 15, blurb: 'Canadian long/short equity pairs 150% long exposure with 50% short exposure.' },
  { ticker: 'FLSP', weightPct: 10, blurb: 'Systematic long/short positions target value, momentum and carry across markets.' },
  { ticker: 'PFMN.TO', weightPct: 10, blurb: 'Market-neutral long/short equity.' },
  { ticker: 'ZXLE.TO', weightPct: 20, blurb: 'U.S. energy stocks through a Canadian-listed ETF with unhedged U.S. dollar exposure.' },
  { ticker: 'DBMF', weightPct: 15, blurb: 'Replicates managed futures positions across stocks, bonds, currencies and commodities.' },
  { ticker: 'GDMN', weightPct: 5, blurb: 'Gold - miners and futures' },
]

export const usLowCorrelationHoldings: PresetHolding[] = [
  { ticker: 'KMLM', weightPct: 25, blurb: 'Trend following across commodity, currency and bond futures.' },
  { ticker: 'DBMF', weightPct: 25, blurb: 'Replicates managed futures positions across stocks, bonds, currencies and commodities.' },
  { ticker: 'XLE', weightPct: 25, blurb: 'U.S. energy producers give the portfolio exposure to oil and gas prices.' },
  { ticker: 'GDMN', weightPct: 7.5, blurb: 'Gold - miners and futures' },
  { ticker: 'ORR', weightPct: 17.5, blurb: 'Global long/short equity pairs long positions in undervalued stocks with shorts in companies the manager expects to lag.' },
]

export const caLowCorrelationHoldings: PresetHolding[] = [
  { ticker: 'KMLM', weightPct: 15, blurb: 'Trend following across commodity, currency and bond futures.' },
  { ticker: 'DBMF', weightPct: 10, blurb: 'Replicates managed futures positions across stocks, bonds, currencies and commodities.' },
  { ticker: 'DGLM.TO', weightPct: 10, blurb: 'Systematic global macro across stocks, interest rates, currencies and commodities.' },
  { ticker: 'ZXLE.TO', weightPct: 25, blurb: 'U.S. energy stocks through a Canadian-listed ETF with unhedged U.S. dollar exposure.' },
  { ticker: 'GDMN', weightPct: 5, blurb: 'Gold - miners and futures' },
  { ticker: 'ATSX.TO', weightPct: 15, blurb: 'Canadian long/short equity pairs 150% long exposure with 50% short exposure.' },
  { ticker: 'EIT-UN.TO', weightPct: 10, blurb: 'Canoe EIT Income Fund, a closed-end fund with monthly distributions.' },
  { ticker: 'PFMN.TO', weightPct: 10, blurb: 'Market-neutral long/short equity.' },
]

// -------------------- Registry --------------------
export const PRESET_DEFINITIONS: PresetDefinition[] = [
  {
    id: US_5_4_3_2_1_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'quarterly',
    holdings: us54321Holdings,
    extraCacheKeyTags: ['quarterly-rebal', 'mate-gde-xle-sso-cloa-ils-orr-zroz-v9'],
  },
  {
    id: US_PREMIA_STACK_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usPremiaStackHoldings,
    extraCacheKeyTags: ['annual-rebal', 'sso-qld-ialt-flsp-ils-dbmf-virt-v2'],
  },
  {
    id: US_INTL_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usInternationalHoldings,
    extraCacheKeyTags: ['synth-heql-mate-v1', 'annual-rebal'],
  },
  {
    id: US_ADVANCED_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usAdvancedHoldings,
    extraCacheKeyTags: ['annual-rebal', 'upro-sso-mate-ntsd'],
  },
  {
    id: US_CORE_BH_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usCoreBuyHoldHoldings,
    extraCacheKeyTags: ['buy-hold'],
  },
  {
    id: US_FACTOR_GROWTH_VALUE_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usFactorGrowthValueHoldings,
    extraCacheKeyTags: ['buy-hold'],
  },
  {
    id: CA_INTL_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caInternationalHoldings,
    extraCacheKeyTags: [
      'synth-heql-inception-2023-10-12',
      'cad-xsp-bench-vfv-ussl-proxy',
      'heql-cad-fin-v2',
      'annual-rebal',
      'cad-levered-125-footnote',
    ],
  },
  {
    id: CA_CORE_BH_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caCoreBuyHoldHoldings,
    extraCacheKeyTags: [
      'cad-xsp-bench-vfv-ussl-proxy',
      'heql-cad-fin-v2',
      'buy-hold',
      'ussl-qqql-cad125-synth',
      'core-30-30-15-25',
    ],
  },
  {
    id: CA_FACTOR_FCMO_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caFactorFcmoHoldings,
    extraCacheKeyTags: ['buy-hold', 'finn-fcmo-fccm-qqql-zlb-vflo-v3'],
  },
  {
    id: CA_FACTOR_GROWTH_VALUE_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caFactorGrowthValueHoldings,
    extraCacheKeyTags: ['buy-hold'],
  },
  {
    id: US_ALPHA_STACK_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'quarterly',
    holdings: usAlphaStackHoldings,
    extraCacheKeyTags: ['quarterly-rebal', 'dbmf-asgm-mate-sso-ialt-v1', 'mate-kmlm-chain-v1'],
  },
  {
    id: CA_ALPHA_STACK_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caAlphaStackHoldings,
    extraCacheKeyTags: ['cad-xsp-bench-vfv-ussl-proxy', 'annual-rebal', 'ussl-qqql-finn-dglm-pfmn-ils-v2'],
  },
  {
    id: US_LONG_SHORT_EQUITY_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usLongShortEquityHoldings,
    extraCacheKeyTags: ['buy-hold', 'gatr-clse-orr-sso-v7'],
  },
  {
    id: CA_SSO_DGLM_RGBM_ARB_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caSsoDglmRgbmArbHoldings,
    extraCacheKeyTags: [
      'cad-xsp-bench-vfv-ussl-proxy',
      'annual-rebal',
      'sso-rssy-mate-dglm-rgbm-arb-asgm-v5',
      'dglm-dbmf-proxy-v1',
    ],
  },
  {
    id: US_PERSONAL_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usPersonalHoldings,
    extraCacheKeyTags: ['annual-rebal'],
  },
  {
    id: CA_PERSONAL_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caPersonalHoldings,
    extraCacheKeyTags: ['annual-rebal'],
  },
  {
    id: US_ALPHA_FLAGSHIP_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usAlphaFlagshipHoldings,
    extraCacheKeyTags: ['annual-rebal'],
  },
  {
    id: CA_ALPHA_FLAGSHIP_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caAlphaFlagshipHoldings,
    extraCacheKeyTags: ['annual-rebal', 'finn-ussl-v2'],
  },
  {
    id: US_FOUR_ALPHA_QUADRANTS_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'annual',
    holdings: usFourAlphaQuadrantsHoldings,
    extraCacheKeyTags: ['annual-rebal', 'orr-sso-spmo-vflo-rnin-tqqq-flsp-ialt-mate-asgm-v5', 'mate-kmlm-chain-v1'],
  },
  {
    id: CA_FOUR_ALPHA_QUADRANTS_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'annual',
    holdings: caFourAlphaQuadrantsHoldings,
    extraCacheKeyTags: [
      'cad-xsp-bench-vfv-ussl-proxy',
      'annual-rebal',
      'orr-sso-fcmo-ne-vflo-tqqq-flsp-pfmn-ils-mate-asgm-dbmf-v6',
      'mate-kmlm-chain-v1',
      'fcmo-spmo-proxy-v1',
    ],
  },
  {
    id: US_BOND_ALT_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usBondAltHoldings,
    benchmarkSymbol: 'AGG',
    extraCacheKeyTags: ['buy-hold', 'dbmf-flsp-mrgr-ialt-jaaa-ils-v5'],
  },
  {
    id: CA_BOND_ALT_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caBondAltHoldings,
    benchmarkSymbol: 'XBB.TO',
    extraCacheKeyTags: ['buy-hold', 'dbmf-flsp-pfmn-arb-pfls-cvd-ils-v5'],
  },
  {
    id: US_SIXTY_FORTY_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usSixtyFortyHoldings,
    benchmarkSymbol: 'AOR',
    extraCacheKeyTags: ['buy-hold', 'mate-asgm-vflo-rnin-clse-orr-dbmf-flsp-mrgr-ils-v4'],
  },
  {
    id: CA_SIXTY_FORTY_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caSixtyFortyHoldings,
    benchmarkSymbol: 'VBAL.TO',
    extraCacheKeyTags: ['buy-hold', 'mate-asgm-vflo-rnin-orr-pfls-dbmf-flsp-pfmn-arb-v2'],
  },
  {
    id: CA_GRANDMAS_PORTFOLIO_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caGrandmasPortfolioHoldings,
    benchmarkSymbol: 'VGRO.TO',
    extraCacheKeyTags: ['buy-hold', 'finn-vflo-eit-pfae-pfls-pfmn-arb-baaa-v8-pfae-130-30-full-capital-no-fx'],
  },
  {
    id: CA_DIVIDENDS_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caDividendsHoldings,
    benchmarkSymbol: 'XBB.TO',
    estimatedDistributionYieldPct: 4.9,
    distributionYieldAsOf: 'August 28, 2026',
    extraCacheKeyTags: ['buy-hold', 'eit-hpr-cvd-hfr-arb-mrgr-baaa-jaaa-v2'],
  },
  {
    id: CA_LOW_BETA_INCOME_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caLowBetaIncomeHoldings,
    benchmarkSymbol: 'XBB.TO',
    estimatedDistributionYieldPct: 4.7,
    distributionYieldAsOf: 'September 10, 2026',
    extraCacheKeyTags: ['buy-hold', 'baaa-cvd-arb-eit-hfr-low-beta-income-v8'],
  },
  {
    id: US_LIMIT_DRAWDOWNS_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usLimitDrawdownsHoldings,
    extraCacheKeyTags: ['buy-hold', 'orr-flsp-ils-xle-kmlm-gld-v2'],
  },
  {
    id: CA_LIMIT_DRAWDOWNS_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caLimitDrawdownsHoldings,
    extraCacheKeyTags: ['buy-hold', 'orr-atsx-flsp-pfmn-zxle-dbmf-gdmn-v2'],
  },
  {
    id: US_LOW_CORRELATION_PRESET_ID,
    region: 'us',
    cadDenominated: false,
    rebalanceSchedule: 'none',
    holdings: usLowCorrelationHoldings,
    extraCacheKeyTags: ['buy-hold', 'kmlm-dbmf-xle-gdmn-orr-v5'],
  },
  {
    id: CA_LOW_CORRELATION_PRESET_ID,
    region: 'ca',
    cadDenominated: true,
    rebalanceSchedule: 'none',
    holdings: caLowCorrelationHoldings,
    extraCacheKeyTags: ['buy-hold', 'kmlm-dbmf-dglm-zxle-gdmn-atsx-eit-pfmn-v7'],
  },
]

export function getPresetById(id: string): PresetDefinition | undefined {
  return PRESET_DEFINITIONS.find((p) => p.id === id)
}

// Trick to ensure PriceSeries module-load order is harmless for callers using `@/lib/presets`.
export type { PriceSeries }
