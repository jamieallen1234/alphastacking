import { portfolios } from '@/lib/portfolios'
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
  | 'low-correlation'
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
  { id: 'low-correlation', title: 'Uncorrelated', subtitle: 'Buy-and-hold portfolios that aim to beat the S&P 500 in U.S. dollars while limiting correlation or drawdowns.' },
]

export const CA_PORTFOLIO_CATEGORIES: PortfolioHubCategoryDef[] = [
  ...US_PORTFOLIO_CATEGORIES.map((category) => category.id === 'low-correlation'
    ? { ...category, subtitle: 'Buy-and-hold portfolios that aim to beat the S&P 500 in Canadian dollars while limiting correlation or drawdowns.' }
    : category),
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
  /** Rebalance cadence — used to render subsection labels within a category. */
  rebalance?: 'annual' | 'quarterly' | 'none'
  /** Optional fixed position within a hub section. Lower values appear first. */
  hubOrder?: number
}

/** Curated routes for US (`/portfolios/...`) */
export const usPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'us-limit-drawdowns',
    hubOrder: 2,
    region: 'us',
    kind: 'live',
    hubSection: 'low-correlation',
    rebalance: 'none',
    title: 'Limit Drawdowns',
    description: 'This buy-and-hold portfolio aims to beat the S&P 500 while keeping drawdowns low. Global long/short equity and U.S. energy stocks drive returns. Gold, catastrophe bonds, managed futures and style premia help cushion losses.',
    addedAt: '2027-01-01',
  },
  {
    slug: 'us-low-correlation',
    hubOrder: 1,
    region: 'us',
    kind: 'live',
    hubSection: 'low-correlation',
    rebalance: 'none',
    title: 'Uncorrelated Alpha',
    description: 'This buy-and-hold portfolio aims to beat the S&P 500 while keeping correlation with the index low. It starts with 50% in managed futures alongside U.S. energy stocks, global long/short equity, gold miners and gold futures.',
    addedAt: '2027-01-01',
  },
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
      'Leveraged U.S. stocks make room for long/short equity and trend following. A 5% allocation to tail risk hedging helps cushion sharp equity sell-offs.',
    addedAt: '2026-04-20',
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
  },
]

/** Curated routes for Canada (`/ca/portfolios/...`) */
export const caPortfolioRoutes: PortfolioRouteDef[] = [
  {
    slug: 'ca-limit-drawdowns',
    hubOrder: 2,
    region: 'ca',
    kind: 'live',
    hubSection: 'low-correlation',
    rebalance: 'none',
    title: 'Limit Drawdowns',
    description: 'This buy-and-hold portfolio aims to beat the S&P 500 in CAD while keeping drawdowns low. Global and Canadian long/short equity start at 40%. Market-neutral equity, style premia and managed futures help cushion losses alongside U.S. energy stocks and gold.',
    addedAt: '2027-01-01',
  },
  {
    slug: 'ca-low-correlation',
    hubOrder: 1,
    region: 'ca',
    kind: 'live',
    hubSection: 'low-correlation',
    rebalance: 'none',
    title: 'Uncorrelated Alpha',
    description: 'This buy-and-hold portfolio aims to beat the S&P 500 in CAD while keeping correlation with the index low. Managed futures and U.S. energy stocks each start at 25%. Global macro, Canadian long/short equity, market-neutral stocks, equity income and gold diversify the mix.',
    addedAt: '2027-01-01',
  },
  {
    slug: 'ca-personal',
    region: 'ca',
    kind: 'live',
    hubSection: 'multi-strat',
    hubOrder: 2,
    rebalance: 'annual',
    title: 'My personal portfolio',
    badge: 'Canada',
    description: 'Canadian and global long/short strategies pair with U.S. value stocks and global growth companies. Managed futures follow trends across markets.',
    addedAt: '2026-12-28',
  },
  {
    slug: 'ca-international',
    region: 'ca',
    kind: 'live',
    hubSection: 'long-short',
    rebalance: 'annual',
    title: 'Global + Long/Short',
    description: 'Global and Canadian long/short equity accounts for 70% of the portfolio. Leveraged U.S. and global stocks supply the remaining equity exposure.',
    featured: true,
    addedAt: '2026-04-15',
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
  },
  {
    slug: 'ca-bond-alternative',
    region: 'ca',
    kind: 'live',
    hubSection: 'retirement',
    rebalance: 'none',
    title: 'Bond Alternative',
    description: 'Convertible and catastrophe bonds make up 25% of the portfolio. Long/short equity, managed futures and merger arbitrage diversify the sources of return.',
    addedAt: '2026-08-14',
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
    description: 'Short-term bonds and floating-rate credit make up 60% of the portfolio. Canadian dividend stocks, convertible bonds and merger arbitrage add income.',
    addedAt: '2026-09-16',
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
  'low-correlation': {
    heading: 'Uncorrelated',
    blurb: 'Buy-and-hold portfolios that aim to beat the S&P 500 while limiting correlation or drawdowns.',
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
