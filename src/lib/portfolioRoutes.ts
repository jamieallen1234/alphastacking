import { portfolios } from '@/lib/portfolios'
import {
  caAlphaFlagshipHoldings,
  caFactorGrowthValueHoldings,
  caPersonalHoldings,
  usPremiaStackHoldings,
  us54321Holdings,
  usAlphaFlagshipHoldings,
  usFactorGrowthValueHoldings,
  usFourAlphaQuadrantsHoldings,
  usLongShortEquityHoldings,
  usPersonalHoldings,
  weightedBeta,
} from '@/lib/presets'

export type PortfolioPageKind = 'live' | 'placeholder' | 'stub'

/** Where the card appears on the portfolios hub (US: category ids; CA: annual-rebalance / buy-hold). */
export type PortfolioHubSection =
  | 'annual-rebalance'   // CA only
  | 'buy-hold'           // CA only
  | 'personal'
  | 'multi-strat'
  | 'return-stacked'
  | 'letf-3x'
  | 'factor'
  | 'trend'
  | 'long-short'
  | 'retirement'

export interface PortfolioHubCategoryDef {
  id: PortfolioHubSection
  title: string
  subtitle?: string
}

export const US_PORTFOLIO_CATEGORIES: PortfolioHubCategoryDef[] = [
  { id: 'personal', title: 'Personal Portfolios', subtitle: 'Jamie Allen, creator of Alpha Stacking, shares his personal ETF allocations.' },
  { id: 'multi-strat', title: 'Multi-Strat', subtitle: 'Diversified multi-sleeve models balanced across strategies.' },
  { id: 'return-stacked', title: 'Return Stacked', subtitle: 'Capital-efficient sleeves that add alpha without reducing equity exposure.' },
  { id: 'letf-3x', title: 'LETF 3x', subtitle: '3x leveraged equity core — advanced portfolios with amplified risk and return.' },
  { id: 'factor', title: 'Factor', subtitle: 'Equity factor portfolios — momentum, value, and quality.' },
  { id: 'trend', title: 'Trend / CTA', subtitle: 'Managed futures and systematic alternatives as the primary alpha engine.' },
  { id: 'long-short', title: 'Long/Short', subtitle: 'Net-long long/short equity across US and global markets.' },
  { id: 'retirement', title: 'Retirement', subtitle: 'Bond-alternative and balanced-allocation models, each measured against its own benchmark.' },
]

export interface PortfolioRouteDef {
  slug: string
  region: 'us' | 'ca'
  kind: PortfolioPageKind
  hubSection: PortfolioHubSection
  title: string
  badge?: string
  description: string
  /** For placeholder/stub: copy metrics from home page cards */
  sourcePortfolioId?: string
  featured?: boolean
  /** ISO date (YYYY-MM-DD) the route + preset first went live on alphastacking.co — drives the /updates page. */
  addedAt?: string
  /** Weighted beta of the preset holdings — used for grade computation on hub cards. */
  weightedBeta?: number
  /** Rebalance cadence — used to render subsection labels within a category. */
  rebalance?: 'annual' | 'none'
  /** Optional fixed position within a hub section. Lower values appear first. */
  hubOrder?: number
}

/** Curated routes for US (`/portfolios/...`) */
export const usPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'us-personal',
    region: 'us',
    kind: 'live',
    hubSection: 'personal',
    rebalance: 'annual',
    title: 'Jamie Allen’s U.S. Portfolio',
    badge: 'Personal portfolio',
    description: 'I put 40% in long/short equity across ORR, CLSE and GATR. VFLO and RNIN cover value stocks across market caps. SSO and QLD add leveraged equity exposure, and MATE pairs stocks with managed futures.',
    addedAt: '2026-12-28',
    weightedBeta: weightedBeta(usPersonalHoldings),
  },
  {
    slug: 'alpha-flagship',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    hubOrder: 1,
    rebalance: 'annual',
    title: 'Alpha Flagship',
    badge: 'Advanced',
    description: 'The 50% value and growth barbell pairs 20% in VFLO with 20% in SPMO and 10% in QLD. MATE pairs equities with managed futures at 15%. ORR and CLSE make up the 35% long/short equity sleeve.',
    addedAt: '2026-12-24',
    weightedBeta: weightedBeta(usAlphaFlagshipHoldings),
  },
  {
    slug: 'us-international',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'US Multi-Strategy',
    description: 'Diversified US-listed mix with intentional beta near 1.0.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: 1.0,
  },
  {
    slug: 'us-advanced',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'US Alpha Stack',
    badge: 'Advanced',
    description:
      'LETF-heavy core with trend, long/short equity, alternatives, and macro sleeves — beta near 1.0.',
    addedAt: '2026-04-20',
    weightedBeta: 1.009,
  },
  {
    slug: 'us-core-buy-hold',
    region: 'us',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Momentum & Value Barbell',
    badge: 'Unleveraged',
    description: 'Equity factor sleeves across momentum, free-cash-flow value, and Nasdaq-100 growth, buffered by a long/short equity allocation.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: 0.915,
  },
  {
    slug: 'us-factor-growth-value',
    region: 'us',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Growth & Value',
    description: 'A buy-and-hold model pairing daily leveraged Nasdaq-100 exposure with global long/short equity and three value funds across market caps and geographies.',
    addedAt: '2026-12-23',
    weightedBeta: weightedBeta(usFactorGrowthValueHoldings),
  },
  {
    slug: 'leveraged-premia',
    region: 'us',
    kind: 'placeholder',
    hubSection: 'letf-3x',
    rebalance: 'annual',
    title: 'Leveraged Premia',
    badge: 'Aggressive',
    description: 'UPRO + SSO + MATE. High-octane LETF core with return-stacked alts.',
    sourcePortfolioId: 'leveraged-premia',
    addedAt: '2026-04-15',
  },
  {
    slug: 'alpha-stack',
    region: 'us',
    kind: 'live',
    hubSection: 'trend',
    rebalance: 'annual',
    title: 'Trend - CTA / Managed Futures',
    description: 'Managed futures and systematic alternatives as the primary alpha engine, anchored by S&P momentum equity.',
    addedAt: '2026-05-23',
    weightedBeta: 0.963,
  },
  {
    slug: 'premia-stack',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Premia',
    badge: 'Advanced',
    description: 'SSO and QLD target twice the daily returns of the S&P 500 and Nasdaq-100. The remaining 60% goes to systematic premia, multi-strategy alternatives, catastrophe bonds and managed futures.',
    addedAt: '2026-05-23',
    weightedBeta: weightedBeta(usPremiaStackHoldings),
  },
  {
    slug: '5-4-3-2-1',
    region: 'us',
    kind: 'live',
    hubSection: 'return-stacked',
    rebalance: 'none',
    title: 'Return Stacked - 5:4:3:2:1',
    description: 'U.S. stocks and managed futures anchor the portfolio. The other sleeves hold gold and energy stocks, credit and catastrophe bonds, global long/short equity, and long Treasuries.',
    addedAt: '2026-05-23',
    weightedBeta: weightedBeta(us54321Holdings),
  },
  {
    slug: 'long-short-equity',
    region: 'us',
    kind: 'live',
    hubSection: 'long-short',
    rebalance: 'none',
    title: 'Long/Short Equity',
    description: 'ORR, CLSE, and GATR select stocks for long and short positions. SSO adds leveraged S&P 500 exposure. DBMF goes long and short across equities, currencies, commodities, and bonds.',
    addedAt: '2026-05-24',
    weightedBeta: weightedBeta(usLongShortEquityHoldings),
  },
  {
    slug: 'four-alpha-quadrants',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Alpha Quadrants',
    badge: 'Advanced',
    description: 'Four equal sleeves pair equity growth with long/short stock selection, factor premia, systematic premia and managed futures. The long/short sleeve combines 12.5% ORR, 5% CLSE and 7.5% SSO. TQQQ adds 5% to the systematic premia sleeve.',
    addedAt: '2026-06-14',
    weightedBeta: weightedBeta(usFourAlphaQuadrantsHoldings),
  },
  {
    slug: 'us-bond-alternative',
    region: 'us',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Bond Alternative',
    description: 'Five low-beta, non-equity-directional strategies built to outrun the aggregate bond index without equity-level risk.',
    addedAt: '2026-08-14',
    weightedBeta: 0.093,
  },
  {
    slug: 'us-sixty-forty',
    region: 'us',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: '60/40 Alpha Stack',
    description: 'Unleveraged equity paired with long/short and trend diversifiers, built for lower drawdown than a traditional 60/40 without giving up return.',
    addedAt: '2026-08-16',
    weightedBeta: 0.497,
  },
]

/** Curated routes for Canada (`/ca/portfolios/...`) */
export const caPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'ca-personal',
    region: 'ca',
    kind: 'live',
    hubSection: 'personal',
    rebalance: 'annual',
    title: 'Jamie Allen’s Canadian Portfolio',
    badge: 'Personal portfolio',
    description: 'I split 80% equally across USSL, ORR, FINN and VFLO. RNIN adds small- and mid-cap value stocks, and MATE pairs U.S. equities with managed futures. I track this portfolio in Canadian dollars.',
    addedAt: '2026-12-28',
    weightedBeta: weightedBeta(caPersonalHoldings),
  },
  {
    slug: 'ca-international',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Global + Long/Short',
    description: 'CAD-diversified US and Canadian sleeves with intentional beta near 1.0.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: 1.010,
  },
  {
    slug: 'ca-core-buy-hold',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'none',
    title: 'US & Canada - Low Beta & Long/Short',
    description:
      'Levered US growth stack with Canadian low-vol equity and preferred income.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: 1.011,
  },
  {
    slug: 'ca-factor-fcmo',
    region: 'ca',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Momentum & Value',
    description: 'Canadian-listed momentum and Nasdaq growth paired with US small-cap value — 60% growth, 40% value, buy and hold.',
    addedAt: '2026-05-25',
    weightedBeta: 0.92,
  },
  {
    slug: 'ca-factor-growth-value',
    region: 'ca',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Growth & Value',
    description: 'A buy-and-hold portfolio split evenly between growth and value. Nasdaq-100 and active global growth sit alongside U.S. value across market caps and a global long/short sleeve.',
    addedAt: '2026-12-23',
    weightedBeta: weightedBeta(caFactorGrowthValueHoldings),
  },
  {
    slug: 'ca-ussl-qqql-hdge',
    region: 'ca',
    kind: 'live',
    hubSection: 'long-short',
    rebalance: 'none',
    title: 'US + Long/Short',
    description:
      'Concentrated levered US growth with a Canadian market-neutral long/short sleeve — three positions, buy and hold.',
    addedAt: '2026-04-15',
    weightedBeta: 1.090,
  },
  {
    slug: 'ca-sso-dglm-rgbm-arb',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'S&P 500 + Macro Stack',
    description:
      'Concentrated U.S. leveraged beta blended with Canadian macro, return-stacked, and arbitrage diversifiers.',
    addedAt: '2026-04-25',
    weightedBeta: 1.093,
  },
  {
    slug: 'ca-alpha-stack',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'none',
    title: 'Canadian Alpha Stack',
    description: 'Leveraged S&P 500 and Nasdaq core with managed futures and market-neutral sleeves.',
    addedAt: '2026-05-23',
    weightedBeta: 0.957,
  },
  {
    slug: 'ca-aggressive',
    region: 'ca',
    kind: 'stub',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Leveraged TSX',
    badge: 'Coming soon',
    description: 'High-conviction Canadian leveraged sleeve, details coming.',
    sourcePortfolioId: 'ca-aggressive',
    addedAt: '2026-04-15',
  },
  {
    slug: 'ca-alpha-flagship',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    hubOrder: 1,
    rebalance: 'annual',
    title: 'Canadian Alpha Flagship',
    badge: 'Advanced',
    description: 'The 60% value and growth barbell pairs 20% in VFLO with 25% in FINN and 15% in USSL. MATE pairs equities with managed futures at 10%. ORR and CLSE make up the 30% long/short equity sleeve.',
    addedAt: '2026-12-24',
    weightedBeta: weightedBeta(caAlphaFlagshipHoldings),
  },
  {
    slug: 'ca-four-alpha-quadrants',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Alpha Quadrants',
    badge: 'Advanced',
    description: 'Four equal sleeves pair equity growth with long/short stock selection, factor premia, systematic premia, and managed futures. A 5% TQQQ position adds 3× daily Nasdaq-100 exposure alongside systematic premia and catastrophe bonds.',
    addedAt: '2026-06-14',
    weightedBeta: 0.98,
  },
  {
    slug: 'ca-bond-alternative',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Bond Alternative',
    description: 'A low-equity-beta alternative to Canadian aggregate bonds that pairs trend, premia, long/short equity and merger arbitrage with convertible and catastrophe bonds.',
    addedAt: '2026-08-14',
    weightedBeta: 0.110,
    hubOrder: 1,
  },
  {
    slug: 'ca-sixty-forty',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: '60/40 Alpha Stack',
    description: 'Unleveraged equity paired with long/short and trend diversifiers, built for lower drawdown than a traditional 60/40 without giving up return.',
    addedAt: '2026-08-16',
    weightedBeta: 0.465,
    hubOrder: 2,
  },
  {
    slug: 'ca-grandmas-portfolio',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: "Grandma's Portfolio",
    description: 'Canadian equity income and alternatives paired with AAA CLO income, measured against VGRO.',
    addedAt: '2026-08-26',
    weightedBeta: 0.669,
    hubOrder: 3,
  },
  {
    slug: 'ca-dividends',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Dividends',
    badge: 'Retirement',
    description: 'Canadian equity income, preferred shares, convertible bonds, ultra-short credit, arbitrage, and AAA CLO sleeves measured against XBB.',
    addedAt: '2026-08-30',
    weightedBeta: 0.252,
    hubOrder: 4,
  },
  {
    slug: 'ca-low-beta-income',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Low Beta Income',
    badge: 'TSX-listed',
    description: 'TSX-listed AAA CLOs, ultra-short investment-grade bonds, convertible bonds, arbitrage, and equity income. Estimated 4.7% distribution yield with beta near 0.11, measured against XBB.',
    addedAt: '2026-09-16',
    weightedBeta: 0.107,
    hubOrder: 5,
  },
]

export const HUB_SECTION_LABEL: Record<
  PortfolioHubSection,
  { heading: string; blurb: string }
> = {
  'annual-rebalance': {
    heading: 'Leveraged — multi-sleeve',
    blurb:
      'Leveraged equity as the core sleeve, sized alongside trend, long/short, and macro sleeves to keep total market sensitivity near 1.0. Rebalanced annually.',
  },
  'buy-hold': {
    heading: 'Buy & hold',
    blurb: 'Non-leveraged portfolios held without rebalancing — simpler construction, lower maintenance.',
  },
  personal: {
    heading: 'Personal Portfolios',
    blurb: 'Jamie Allen, creator of Alpha Stacking, shares his personal ETF allocations.',
  },
  'multi-strat': {
    heading: 'Multi-Strat',
    blurb: 'Diversified multi-sleeve models balanced across strategies.',
  },
  'return-stacked': {
    heading: 'Return Stacked',
    blurb: 'Capital-efficient sleeves that add alpha without reducing equity exposure.',
  },
  'letf-3x': {
    heading: 'LETF 3x',
    blurb: '3x leveraged equity core — advanced portfolios with amplified risk and return.',
  },
  'factor': {
    heading: 'Factor',
    blurb: 'Equity factor portfolios — momentum, value, and quality.',
  },
  'trend': {
    heading: 'Trend / CTA',
    blurb: 'Managed futures and systematic alternatives as the primary alpha engine.',
  },
  'long-short': {
    heading: 'Long/Short',
    blurb: 'Net-long long/short equity across US and global markets.',
  },
  'retirement': {
    heading: 'Retirement',
    blurb: 'Bond-alternative and balanced-allocation models, each measured against its own benchmark.',
  },
}

export function getPortfolioCardById(id: string) {
  return portfolios.find((p) => p.id === id)
}

/** Routes shown on portfolio hub grids (excludes coming-soon stubs and preview-only placeholders). */
export function portfolioHubRoutes(routes: PortfolioRouteDef[]) {
  return routes.filter((r) => r.kind === 'live')
}
