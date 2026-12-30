import { portfolios } from '@/lib/portfolios'
import {
  caAlphaFlagshipHoldings,
  caAlphaStackHoldings,
  caCoreBuyHoldHoldings,
  caFactorFcmoHoldings,
  caFactorGrowthValueHoldings,
  caFourAlphaQuadrantsHoldings,
  caInternationalHoldings,
  caPersonalHoldings,
  caSixtyFortyHoldings,
  caSsoDglmRgbmArbHoldings,
  usPremiaStackHoldings,
  us54321Holdings,
  usAdvancedHoldings,
  usAlphaFlagshipHoldings,
  usAlphaStackHoldings,
  usFactorGrowthValueHoldings,
  usFourAlphaQuadrantsHoldings,
  usLongShortEquityHoldings,
  usPersonalHoldings,
  usSixtyFortyHoldings,
  weightedBeta,
} from '@/lib/presets'

export type PortfolioPageKind = 'live' | 'placeholder' | 'stub'

/** Where the card appears on the portfolios hub (US: category ids; CA: annual-rebalance / buy-hold). */
export type PortfolioHubSection =
  | 'annual-rebalance'   // CA only
  | 'buy-hold'           // CA only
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
  { id: 'multi-strat', title: 'Multi-Strat', subtitle: 'Portfolios that combine stock selection, managed futures and other sources of return.' },
  { id: 'return-stacked', title: 'Return Stacked', subtitle: 'Funds that combine stock exposure with a second strategy in the same investment.' },
  { id: 'letf-3x', title: 'LETF 3x', subtitle: '3x leveraged equity core — advanced portfolios with amplified risk and return.' },
  { id: 'factor', title: 'Factor', subtitle: 'Stock selection based on momentum, value and quality.' },
  { id: 'trend', title: 'Trend / CTA', subtitle: 'Managed futures strategies that follow trends across markets.' },
  { id: 'long-short', title: 'Long/Short', subtitle: 'Stock selection across long and short positions in U.S. and global markets.' },
  { id: 'retirement', title: 'Retirement', subtitle: 'Income portfolios, bond alternatives and balanced strategies.' },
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
  rebalance?: 'annual' | 'quarterly' | 'none'
  /** Optional fixed position within a hub section. Lower values appear first. */
  hubOrder?: number
}

/** Curated routes for US (`/portfolios/...`) */
export const usPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'us-personal',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    hubOrder: 2,
    rebalance: 'annual',
    title: 'My personal portfolio',
    badge: 'U.S.',
    description: 'Half the portfolio pairs long/short stock selection with S&P 500 exposure. The other half combines U.S. value stocks, Nasdaq growth and managed futures.',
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
    description: 'U.S. value stocks pair with leveraged Nasdaq growth, long/short equity and managed futures. Catastrophe bonds offer a yield premium over Treasury bills with low correlation to the rest of the portfolio.',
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
    description: 'U.S. and international stocks paired with long/short equity, managed futures and carry. The portfolio targets beta near 1.0.',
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
      'Leveraged U.S. stocks make room for long/short equity, trend following and systematic alternatives. The portfolio targets beta near 1.0.',
    addedAt: '2026-04-20',
    weightedBeta: weightedBeta(usAdvancedHoldings),
  },
  {
    slug: 'us-core-buy-hold',
    region: 'us',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Momentum & Value Barbell',
    badge: 'Unleveraged',
    description: 'Nasdaq growth and U.S. momentum stocks make up 60% of the portfolio. Value stocks and long/short equity split the remaining 40%.',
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
    description: 'A 20% allocation targets twice the daily return of the Nasdaq-100. The rest combines value stocks across market caps with global long/short equity.',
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
    description: 'Leveraged S&P 500 exposure paired with trend-following managed futures.',
    sourcePortfolioId: 'leveraged-premia',
    addedAt: '2026-04-15',
  },
  {
    slug: 'alpha-stack',
    region: 'us',
    kind: 'live',
    hubSection: 'trend',
    rebalance: 'quarterly',
    title: 'Trend - CTA / Managed Futures',
    description: 'S&P 500 exposure paired with trend following and global macro. Managed futures can take long and short positions across stocks, bonds, currencies and commodities.',
    addedAt: '2026-05-23',
    weightedBeta: weightedBeta(usAlphaStackHoldings),
  },
  {
    slug: 'premia-stack',
    region: 'us',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Premia',
    badge: 'Advanced',
    description: 'Leveraged S&P 500 and Nasdaq-100 funds make up 35% of the portfolio. A 5% stake in Virtu Financial adds exposure to market making alongside systematic strategies, managed futures and catastrophe bonds.',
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
    description: 'U.S. stocks and managed futures form the largest of five sleeves. Gold and energy stocks hedge inflation, while long-term Treasuries hedge deflation.',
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
    description: 'Three long/short strategies account for 80% of the portfolio, spanning global stocks and U.S. companies of all sizes. The remaining 20% adds leveraged S&P 500 exposure.',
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
    description: 'Four equal sleeves combine global long/short equity, U.S. value and momentum, systematic premia and managed futures. The futures sleeve pairs trend following with global macro.',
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
    description: 'Floating-rate credit and merger arbitrage make up half the portfolio. Systematic strategies and catastrophe bonds add other sources of return with low equity beta.',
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
    description: 'U.S. value stocks and long/short equity pair with managed futures and global macro. Merger arbitrage and catastrophe bonds add income with low equity beta.',
    addedAt: '2026-08-16',
    weightedBeta: weightedBeta(usSixtyFortyHoldings),
  },
]

/** Curated routes for Canada (`/ca/portfolios/...`) */
export const caPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'ca-personal',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    hubOrder: 2,
    rebalance: 'annual',
    title: 'My personal portfolio',
    badge: 'Canada',
    description: 'Canadian and global long/short strategies pair with U.S. value stocks and global growth companies. Managed futures follow trends across markets. The portfolio targets beta near 1.0.',
    addedAt: '2026-12-28',
    weightedBeta: weightedBeta(caPersonalHoldings),
  },
  {
    slug: 'ca-international',
    region: 'ca',
    kind: 'live',
    hubSection: 'long-short',
    rebalance: 'annual',
    title: 'Global + Long/Short',
    description: 'Global and Canadian long/short equity accounts for 70% of the portfolio. Leveraged U.S. and global stocks bring weighted beta near 1.0.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: weightedBeta(caInternationalHoldings),
  },
  {
    slug: 'ca-core-buy-hold',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'none',
    title: 'US & Canada - Low Beta & Long/Short',
    description:
      'Leveraged U.S. stocks make up 65% of the portfolio. Low-volatility Canadian stocks and long/short equity make up the rest.',
    featured: true,
    addedAt: '2026-04-15',
    weightedBeta: weightedBeta(caCoreBuyHoldHoldings),
  },
  {
    slug: 'ca-factor-fcmo',
    region: 'ca',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Momentum & Value',
    description: 'Canadian and U.S. momentum funds each make up 10% of the portfolio. Global growth and the Nasdaq-100 add 35%, alongside low-volatility Canadian stocks and U.S. value.',
    addedAt: '2026-05-25',
    weightedBeta: weightedBeta(caFactorFcmoHoldings),
  },
  {
    slug: 'ca-factor-growth-value',
    region: 'ca',
    kind: 'live',
    hubSection: 'factor',
    rebalance: 'none',
    title: 'Factor - Growth & Value',
    description: 'Half the portfolio combines Nasdaq growth with global innovators. The other half pairs U.S. value stocks with global long/short equity.',
    addedAt: '2026-12-23',
    weightedBeta: weightedBeta(caFactorGrowthValueHoldings),
  },
  {
    slug: 'ca-sso-dglm-rgbm-arb',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'S&P 500 + Macro Stack',
    description:
      'Leveraged S&P 500 exposure paired with global macro, trend following and futures carry. Merger arbitrage makes up 15% of the portfolio.',
    addedAt: '2026-04-25',
    weightedBeta: weightedBeta(caSsoDglmRgbmArbHoldings),
  },
  {
    slug: 'ca-alpha-stack',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    rebalance: 'none',
    title: 'Canadian Alpha Stack',
    description: 'Leveraged U.S. stocks and global innovators make up 70% of the portfolio. Managed futures and market-neutral equity make up the rest.',
    addedAt: '2026-05-23',
    weightedBeta: weightedBeta(caAlphaStackHoldings),
  },
  {
    slug: 'ca-aggressive',
    region: 'ca',
    kind: 'stub',
    hubSection: 'multi-strat',
    rebalance: 'annual',
    title: 'Leveraged TSX',
    badge: 'Coming soon',
    description: 'Leveraged global stocks paired with long/short equity in North America and emerging markets.',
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
    description: 'U.S. value and global growth stocks make up 45% of the portfolio. An equal share pairs long/short equity with S&P 500 exposure. Managed futures account for the final 10%.',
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
    description: 'Four equal sleeves combine global long/short equity, momentum and value, systematic premia and managed futures. The futures sleeve pairs trend following and global macro with S&P 500 exposure. Catastrophe bonds add income to the premia sleeve.',
    addedAt: '2026-06-14',
    weightedBeta: weightedBeta(caFourAlphaQuadrantsHoldings),
  },
  {
    slug: 'ca-bond-alternative',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Bond Alternative',
    description: 'Convertible and catastrophe bonds make up 25% of the portfolio. Long/short equity, managed futures and merger arbitrage help keep equity beta near 0.1.',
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
    description: 'U.S. value stocks and long/short equity pair with managed futures and global macro. Canadian-listed funds add merger arbitrage and market-neutral equity.',
    addedAt: '2026-08-16',
    weightedBeta: weightedBeta(caSixtyFortyHoldings),
    hubOrder: 2,
  },
  {
    slug: 'ca-grandmas-portfolio',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: "Grandma's Portfolio",
    description: 'Canadian dividend stocks and floating-rate credit provide income. Global growth, U.S. value and long/short equity add potential for capital gains.',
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
    description: 'Canadian dividend stocks and preferred shares make up 45% of the portfolio. Short-term credit, convertible bonds and merger arbitrage diversify income.',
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
    description: 'Short-term bonds and floating-rate credit make up 60% of the portfolio. Canadian dividend stocks, convertible bonds and merger arbitrage add income with equity beta near 0.1.',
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
