export const RETURN_STACKED_15_TO_18_TITLE = 'Return Stacked - 1.5-1.8x Leverage'

/** ETF hub groupings. US uses split return-stacked rows; CA collapses those into one "Return Stacked" section (see `getEtfHubCategoryRows`). */
export const ETF_CATEGORY_ROWS = [
  {
    id: 'return-stacked-ge-2x',
    title: 'Return Stacked — 2×',
    subtitle:
      'Funds that hold roughly 1× equity and 1× an alternative sleeve (managed futures, macro, commodities) on the same dollar, using futures or swaps.',
  },
  {
    id: 'return-stacked-lt-2x',
    title: RETURN_STACKED_15_TO_18_TITLE,
    subtitle:
      'These ETFs target $150 to $180 of combined exposure for every $100 invested. NTSX pairs $90 in U.S. stocks with $60 in Treasury futures.',
  },
  {
    id: 'premia-systematic-alternatives',
    title: 'Premia and systematic alternatives',
    subtitle:
      'Rules-based funds that harvest persistent return factors — value, carry, momentum, quality — across many markets simultaneously.',
  },
  {
    id: 'factor-momentum',
    title: 'Factor - Momentum',
    subtitle:
      'Equity ETFs that tilt toward recent relative strength. They ride leadership while a trend persists and rotate when it breaks.',
  },
  {
    id: 'factor-value',
    title: 'Factor - Value',
    subtitle:
      'Equity ETFs that tilt toward cheap, cash-generative companies, including free-cash-flow and small-cap value sleeves.',
  },
  {
    id: 'factor-active',
    title: 'Factor - Concentrated active',
    subtitle:
      'High-conviction active managers running focused books, roughly 20 to 50 names selected bottom-up rather than tracking a factor index.',
  },
  {
    id: 'managed-futures',
    title: 'Managed futures',
    subtitle:
      'Trend-following funds that go long or short across equities, bonds, currencies, and commodities based on which direction prices are moving.',
  },
  {
    id: 'single-asset-managed-futures',
    title: 'Managed futures - single asset',
    subtitle:
      'Systematic futures strategies that trade a single asset class instead of the full managed-futures mix. Currency carry and mean-reversion, or commodity long/short.',
  },
  {
    id: 'long-short',
    title: 'Long/short',
    subtitle:
      'Funds that hold long positions in stocks they expect to outperform and short positions in stocks they expect to underperform.',
  },
  {
    id: 'global-macro',
    title: 'Global macro',
    subtitle:
      'Funds that take positions across currencies, interest rates, equities, and commodities based on macroeconomic themes and environment analysis.',
  },
  {
    id: 'arbitrage',
    title: 'Arbitrage',
    subtitle:
      'Merger arbitrage funds buy companies that have announced acquisition deals and short the acquirer, capturing the spread between the current stock price and the deal price. Returns are driven by deal completion rates and timelines, with low correlation to broad equity moves.',
  },
  {
    id: 'leveraged-equity',
    title: 'Leveraged equity ETFs',
    subtitle:
      'Daily-resetting funds that deliver 2× or 3× the daily return of a broad equity index. They amplify both gains and losses, and volatility drag means long-term returns don\'t simply scale with the multiple.',
  },
  {
    id: 'fixed-income',
    title: 'Fixed income',
    subtitle:
      'ETFs that invest in bonds, structured credit, and floating-rate instruments. Includes AAA CLO funds, investment-grade credit, and bond strategies used as collateral or yield sleeves in portfolio construction.',
  },
  {
    id: 'volatility',
    title: 'Volatility',
    subtitle:
      'Instruments that express volatility risk without VIX futures drag. Includes tail-risk options structures that pay off in crash events and HFT market-makers whose revenue accelerates when spreads widen.',
  },
  {
    id: 'crypto',
    title: 'Crypto & digital assets',
    subtitle:
      'ETFs providing exposure to bitcoin, ethereum, or a basket of digital assets.',
  },
] as const

export type EtfCategoryRow = { id: string; title: string; subtitle?: string }

/** Single Factor row used on the CA hub, which collapses the US Momentum / Value / Concentrated active split. */
const CA_FACTOR_ROW: EtfCategoryRow = {
  id: 'factor',
  title: 'Factor',
  subtitle:
    'Equity ETFs that tilt toward specific stock characteristics (momentum, value, quality, small-cap) that have historically outperformed the broad market over long periods.',
}

/** The Canadian hub combines the return-stacked sections and the factor sections. */
export function getEtfHubCategoryRows(variant: 'us' | 'ca'): EtfCategoryRow[] {
  if (variant === 'us') {
    return ETF_CATEGORY_ROWS.map((r) =>
      r.id === 'crypto'
        ? { id: r.id, title: 'Return Stacked - Crypto', subtitle: r.subtitle }
        : { id: r.id, title: r.title, subtitle: r.subtitle }
    )
  }
  return [
    {
      id: 'return-stacked',
      title: 'Return Stacked',
      subtitle:
        'Funds that hold an equity sleeve and an alternative sleeve (managed futures, macro, commodities) simultaneously on the same capital, using futures or swaps. You keep the full equity position and add a diversifying return source on top.',
    },
    ...ETF_CATEGORY_ROWS.filter(
      (r) =>
        r.id !== 'return-stacked-ge-2x' &&
        r.id !== 'return-stacked-lt-2x' &&
        r.id !== 'managed-futures' &&
        r.id !== 'single-asset-managed-futures' &&
        r.id !== 'factor-value' &&
        r.id !== 'factor-active' &&
        r.id !== 'volatility'
    ).map((r) =>
      r.id === 'factor-momentum'
        ? CA_FACTOR_ROW
        : { id: r.id, title: r.title, subtitle: r.subtitle }
    ),
  ]
}
