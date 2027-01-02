import type { StrategyPieSlice } from '@/components/StrategyPieChart'

// -------------------- Derived category pie (every portfolio) --------------------
//
// Each slice fuses an alpha category (from the ETF hub taxonomy) with the index growth
// engine that funds it. Growth is assigned to alpha sections by leverage: high-leverage
// (3×) growth pairs with the lowest-beta alpha, moderate-leverage growth pairs with the
// most directional (Long/short) alpha, and a lone growth engine splits across same-beta
// sleeves. See the plan / `buildPairedSlices` below.
//
// NOTE for new portfolios: any genuinely new ticker must be added to one of the maps
// below (stacked split, factor, growth, or alpha), or it renders as "Unclassified".

type HoldingInput = { ticker: string; weightPct: number }

/** Self-paired return-stacked funds: [equity index label | null, alpha category]. */
const STACK_SPLIT: Record<string, [string | null, string]> = {
  MATE: ['S&P 500', 'Managed futures'],
  ASGM: ['Global', 'Global macro'],
  RSST: ['S&P 500', 'Managed futures'],
  RSSY: ['S&P 500', 'Premia/carry'],
  RSSB: ['Global', 'Fixed income'],
  GDE: ['S&P 500', 'Real assets/gold'],
  NTSX: ['S&P 500', 'Fixed income'],
  GDT: [null, 'Real assets/gold'],
  'RGBM.TO': ['Global', 'Global macro'],
  // Equity on both sides (US large-cap base + long/short equity overlay): split between
  // its S&P 500 beta and its long/short alpha rather than counting it as pure alpha.
  WTLS: ['S&P 500', 'Long/short'],
}

/**
 * Long-only factor funds: self-paired. Growth is the fund's OWN equity holdings (not a separate
 * S&P 500 index sleeve) and the factor tilt is the alpha. In a factor barbell (e.g. momentum + value)
 * the growth is the equity of those factor holdings; when a real growth engine (LETF in GROWTH_FUNDS)
 * is also present it adds its own index growth on top.
 */
const FACTOR_FUNDS: Record<string, string> = {
  SPMO: 'US large-cap',
  VFLO: 'US large-cap',
  RNIN: 'US small- and mid-cap',
  'ZLB.TO': 'Canadian equity',
  'FCMO.NE': 'US large-cap',
  'FCCM.NE': 'Canadian equity',
  'FINN.NE': 'Global equity',
  'TEC.TO': 'Global technology equity',
}

/** Pure-growth funds (levered / plain index): ticker → index label. */
const GROWTH_FUNDS: Record<string, string> = {
  SPY: 'S&P 500',
  SSO: 'S&P 500',
  UPRO: 'S&P 500',
  'USSL.TO': 'S&P 500',
  QQQ: 'Nasdaq-100',
  QLD: 'Nasdaq-100',
  TQQQ: 'Nasdaq-100',
  'QQQL.TO': 'Nasdaq-100',
  'HEQL.TO': 'Global',
  NTSD: 'S&P 500/Intl',
  'EIT-UN.TO': 'Canadian equity',
}

/** Leverage multiple per growth fund (drives high-vs-moderate pairing). */
const LEVERAGE: Record<string, number> = {
  UPRO: 3,
  TQQQ: 3,
  SSO: 2,
  QLD: 2,
  NTSD: 1.5,
  'USSL.TO': 1.25,
  'QQQL.TO': 1.25,
  'HEQL.TO': 1.25,
  QQQ: 1,
}

/** Pure-alpha funds: ticker → ETF hub alpha category. */
const ALPHA_FUNDS: Record<string, string> = {
  CLSE: 'Long/short',
  GATR: 'Long/short',
  ORR: 'Long/short',
  'HDGE.TO': 'Long/short',
  'PFAE.TO': 'Long/short',
  'PFLS.TO': 'Long/short',
  // Market-neutral implementation, but the return source is paired long and short equity selection.
  'PFMN.TO': 'Long/short',
  'ATSX.TO': 'Long/short',
  FLSP: 'Premia/carry',
  FOXY: 'Premia/carry',
  IALT: 'Premia/carry',
  DBMF: 'Managed futures',
  ILS: 'Catastrophe bonds',
  CLOA: 'Floating-rate credit',
  HARD: 'Global macro',
  'DGLM.TO': 'Global macro',
  'ARB.TO': 'Arbitrage',
  'BAAA.TO': 'Fixed income',
  'HPR.TO': 'Fixed income',
  'CVD.TO': 'Fixed income',
  'HFR.TO': 'Fixed income',
  'PFAA.TO': 'Premia/carry',
  ZROZ: 'Fixed income',
  GLD: 'Real assets/gold',
}

/** Indicative net equity beta per alpha category (sorts hedged vs directional). */
const SECTION_BETA: Record<string, number> = {
  'Long/short': 0.6,
  'Real assets/gold': 0.1,
  Arbitrage: 0.05,
  'Premia/carry': 0,
  'Managed futures': 0,
  'Global macro': 0,
  'Fixed income': -0.1,
}

/** Human phrase per alpha category, shown on the "Alpha:" legend line. */
const ALPHA_PHRASE: Record<string, string> = {
  'Long/short': 'long/short equity',
  'Premia/carry': 'systematic premia / carry',
  'Managed futures': 'managed futures (trend)',
  'Market making': 'equity market making',
  'Tail risk': 'S&P 500 options',
  'Catastrophe bonds': 'catastrophe bonds and insurance-linked securities',
  'Floating-rate credit': 'AAA floating-rate CLOs',
  'Global macro': 'global macro',
  Arbitrage: 'merger arbitrage',
  Factor: 'equity factor (momentum, value)',
  'Fixed income': 'long-duration bonds',
  'Real assets/gold': 'gold / real assets',
}

/**
 * Non-growth environments each alpha category adds resilience in, shown as legend badges.
 * Growth is omitted because it is the implicit shared core of every alpha-stacking book.
 * Lists stay in the canonical order: Inflation, Recession, Deflation, Sideways Chop.
 */
const CATEGORY_ENVIRONMENTS: Record<string, string[]> = {
  'Long/short': ['Sideways Chop'],
  Factor: ['Inflation'],
  'Premia/carry': ['Inflation', 'Sideways Chop'],
  'Managed futures': ['Inflation', 'Recession', 'Deflation'],
  'Global macro': ['Inflation', 'Recession', 'Deflation'],
  Arbitrage: ['Sideways Chop'],
  'Fixed income': ['Recession', 'Deflation'],
  'Real assets/gold': ['Inflation', 'Recession', 'Deflation'],
}

const SLICE_PALETTE = [
  '#7aa6e8',
  '#5dca8a',
  '#e8944a',
  '#c9a84c',
  '#b07ad8',
  '#5cb8c4',
  '#d8728f',
  '#8c9a5b',
  '#c98a5c',
  '#7f8cd0',
]

const DIRECTIONAL_BETA = 0.3

type Section = {
  category: string
  weight: number
  indexes: Set<string>
  growthFunds: string[]
  alphaFunds: string[]
  needy: boolean
}

function uniqueIndexes(set: Set<string>): string {
  return [...new Set([...set].flatMap((s) => s.split('/')))].join('/')
}

/**
 * Build category-pie slices from preset holdings: classify each holding, group pure-alpha
 * funds into sections, then assign each growth engine to a section by leverage/beta.
 * Returns slices summing to ~100% of capital weight, sorted largest-first.
 */
export function buildPairedSlices(holdings: HoldingInput[], slug?: string): StrategyPieSlice[] {
  const canadianQuadrants = slug === 'ca-four-alpha-quadrants'
  const quadrants = canadianQuadrants || slug === 'four-alpha-quadrants'
  const alphaFunds = canadianQuadrants
    ? { ...ALPHA_FUNDS, 'PFMN.TO': 'Premia/carry', ILS: 'Premia/carry' }
    : ALPHA_FUNDS
  const sections = new Map<string, Section>()
  const add = (
    category: string,
    weight: number,
    opts: { growthFund?: string; alphaFund?: string; index?: string | null; needy?: boolean }
  ) => {
    let s = sections.get(category)
    if (!s) {
      s = { category, weight: 0, indexes: new Set(), growthFunds: [], alphaFunds: [], needy: false }
      sections.set(category, s)
    }
    s.weight += weight
    if (opts.growthFund) s.growthFunds.push(opts.growthFund)
    if (opts.alphaFund) s.alphaFunds.push(opts.alphaFund)
    if (opts.index) s.indexes.add(opts.index)
    if (opts.needy) s.needy = true
  }

  const growthQueue: Array<{ ticker: string; weight: number; index: string }> = []

  for (const h of holdings) {
    const t = h.ticker.toUpperCase()
    const w = h.weightPct
    if (quadrants && t === 'SSO') {
      // One holding in the backtest, split equally across two quadrants in the legend.
      const growth = { growthFund: t, index: GROWTH_FUNDS[t] }
      add('Long/short', w / 2, growth)
      add('Managed futures', w / 2, growth)
    } else if (quadrants && t === 'TQQQ') {
      add('Premia/carry', w, { growthFund: t, index: GROWTH_FUNDS[t] })
    } else if (quadrants && t === 'ASGM') {
      add('Managed futures', w, { growthFund: t, alphaFund: t, index: 'Global' })
    } else if (t === 'VIRT') {
      add('Market making', w, { alphaFund: t })
    } else if (t === 'CAOS') {
      add('Tail risk', w, { alphaFund: t })
    } else if (STACK_SPLIT[t]) {
      const [index, category] = STACK_SPLIT[t]
      add(category, w, { growthFund: index ? t : undefined, alphaFund: t, index })
    } else if (FACTOR_FUNDS[t]) {
      add('Factor', w, { growthFund: t, alphaFund: t, index: FACTOR_FUNDS[t] })
    } else if (GROWTH_FUNDS[t]) {
      growthQueue.push({ ticker: t, weight: w, index: GROWTH_FUNDS[t] })
    } else if (alphaFunds[t]) {
      add(alphaFunds[t], w, { alphaFund: t, needy: true })
    } else {
      add(`Unclassified (${t})`, w, { alphaFund: t })
    }
  }

  const needy = [...sections.values()].filter((s) => s.needy).map((s) => s.category)

  if (needy.length === 0) {
    // No pure-alpha sleeve to fund: fold growth into the largest existing self-paired
    // section (e.g. ca-factor-fcmo: Nasdaq growth joins Factor). If nothing exists, the
    // growth becomes its own core slice.
    const largest = [...sections.values()].sort((a, b) => b.weight - a.weight)[0]
    for (const g of growthQueue) {
      if (largest) {
        largest.weight += g.weight
        largest.growthFunds.push(g.ticker)
        largest.indexes.add(g.index)
      } else {
        add(`Growth core (${g.index})`, g.weight, { growthFund: g.ticker, index: g.index })
      }
    }
  } else {
    const directional = needy
      .filter((c) => SECTION_BETA[c] >= DIRECTIONAL_BETA)
      .sort((a, b) => sections.get(b)!.weight - sections.get(a)!.weight)
    const hedgedFirst = [...needy].sort((a, b) => (SECTION_BETA[a] ?? 0) - (SECTION_BETA[b] ?? 0))
    const noDirectional = directional.length === 0
    // Snapshot original alpha weights so the pro-rata split is not compounded by growth
    // already added from a prior growth fund.
    const alphaWeight = new Map(needy.map((c) => [c, sections.get(c)!.weight]))
    const alphaTotal = needy.reduce((sum, c) => sum + alphaWeight.get(c)!, 0) || needy.length

    for (const g of growthQueue) {
      if (noDirectional) {
        // Lone/low-beta book: split this growth engine across all sleeves pro-rata.
        for (const c of needy) {
          const s = sections.get(c)!
          s.weight += g.weight * (alphaWeight.get(c)! / alphaTotal)
          s.growthFunds.push(`${g.ticker}*`)
          s.indexes.add(g.index)
        }
      } else {
        const target =
          (LEVERAGE[g.ticker] ?? 1) >= 2.5 ? hedgedFirst[0] : directional[0]
        const s = sections.get(target)!
        s.weight += g.weight
        s.growthFunds.push(g.ticker)
        s.indexes.add(g.index)
      }
    }
  }

  const ordered = [...sections.values()].sort((a, b) => b.weight - a.weight)
  return ordered.map((s, i) => {
    const indexLabel = uniqueIndexes(s.indexes)
    const hasGrowth = indexLabel.length > 0
    const growthTickers = [...new Set(s.growthFunds)].join(', ')
    const alphaTickers = [...new Set(s.alphaFunds)].join(', ')
    let phrase = ALPHA_PHRASE[s.category]
    if (s.category === 'Premia/carry' && s.alphaFunds.includes('ILS')) {
      phrase = 'systematic premia and catastrophe bonds'
    }
    if (s.category === 'Managed futures' && s.alphaFunds.includes('ASGM')) {
      phrase = 'managed futures and global macro'
    }
    // Title is just the alpha category; the paired index is shown on the "Growth:" line.
    // No description: the Alpha/Growth lines already say it.
    return {
      label: s.category,
      weightPct: Math.round(s.weight * 10) / 10,
      color: SLICE_PALETTE[i % SLICE_PALETTE.length],
      growthComponent: hasGrowth ? `${indexLabel}${growthTickers ? ` (${growthTickers})` : ''}` : undefined,
      alpha: phrase ? `${phrase}${alphaTickers ? ` (${alphaTickers})` : ''}` : undefined,
      environments: CATEGORY_ENVIRONMENTS[s.category],
    }
  })
}

// -------------------- Custom (macro-environment) pies --------------------
//
// A couple of portfolios are macro-environment books, not alpha-stacking books, so the
// derived growth+alpha pie misrepresents them. They use hand-authored regime slices keyed
// to the macro environments (see EnvironmentChart `ENV_COLORS`).

/** Macro-environment palette (mirrors EnvironmentChart's ENV_COLORS). */
const ENV_COLORS = {
  Growth: '#5dca8a',
  Inflation: '#e8944a',
  Recession: '#e24b4a',
  Deflation: '#85b7eb',
  'Sideways Chop': '#c9a84c',
} as const

export interface PieConfig {
  slices: StrategyPieSlice[]
  centerLabel: string
  centerSubLabel: string
}

const CUSTOM_PIE_CONFIG: Record<string, PieConfig> = {
  '5-4-3-2-1': {
    centerLabel: 'Macro regimes',
    centerSubLabel: '5 environments',
    slices: [
      { label: 'Growth', weightPct: 35, color: ENV_COLORS.Growth, description: 'MATE pairs U.S. large-cap equity with trend-following managed futures.' },
      { label: 'Inflation', weightPct: 25, color: ENV_COLORS.Inflation, description: 'The portfolio puts 15% in GDE for U.S. stocks and gold futures and 10% in XLE for energy producers.' },
      { label: 'Equity & income', weightPct: 20, color: ENV_COLORS.Recession, description: 'SSO adds leveraged U.S. equity. CLOA adds floating-rate credit and ILS adds catastrophe bonds.' },
      { label: 'Sideways Chop', weightPct: 15, color: ENV_COLORS['Sideways Chop'], description: 'ORR uses fundamental stock selection across a global long/short equity book.' },
      { label: 'Deflation', weightPct: 5, color: ENV_COLORS.Deflation, description: 'ZROZ holds long-duration zero-coupon Treasuries for exposure to falling yields.' },
    ],
  },
}

/**
 * Pie configuration for a portfolio detail page. A few macro-environment books use custom
 * regime slices; every other preset (including the Alpha Quadrants) derives a growth+alpha
 * category pie from its holdings, so new portfolios get a pie automatically.
 */
export function pieConfigForPreset(slug: string, holdings: HoldingInput[]): PieConfig {
  if (slug === 'us-limit-drawdowns' || slug === 'ca-limit-drawdowns') {
    const labels: Record<string, string> = {
      ORR: 'Global long/short equity',
      'ATSX.TO': 'Canadian long/short equity',
      FLSP: 'Style premia',
      'PFMN.TO': 'Market-neutral equity',
      ILS: 'Catastrophe bonds',
      XLE: 'U.S. energy',
      'ZXLE.TO': 'U.S. energy',
      KMLM: 'Managed futures',
      DBMF: 'Managed futures',
      GLD: 'Physical gold',
      GDMN: 'Gold miners and futures',
    }
    return {
      centerLabel: 'Limit Drawdowns',
      centerSubLabel: 'Target mix',
      slices: holdings.map(({ ticker, weightPct }, index) => ({
        label: labels[ticker] ?? ticker,
        weightPct,
        color: SLICE_PALETTE[index],
        description: ticker,
      })),
    }
  }
  if (slug === 'ca-low-correlation' || slug === 'us-low-correlation') {
    const strategies = [
      { label: 'Managed futures', tickers: ['KMLM', 'DBMF'] },
      ...(slug === 'ca-low-correlation' ? [{ label: 'Global macro', tickers: ['DGLM.TO'] }] : []),
      { label: 'U.S. energy', tickers: [slug === 'us-low-correlation' ? 'XLE' : 'ZXLE.TO'] },
      { label: 'Gold miners and futures', tickers: ['GDMN'] },
      slug === 'us-low-correlation'
        ? { label: 'Global long/short equity', tickers: ['ORR'] }
        : { label: 'Canadian long/short equity', tickers: ['ATSX.TO'] },
      ...(slug === 'ca-low-correlation'
        ? [
            { label: 'Equity income', tickers: ['EIT-UN.TO'] },
            { label: 'Market-neutral equity', tickers: ['PFMN.TO'] },
          ]
        : []),
    ]
    return {
      centerLabel: 'Low correlation',
      centerSubLabel: 'Target mix',
      slices: strategies.map(({ label, tickers }, index) => ({
        label,
        weightPct: holdings
          .filter(({ ticker }) => tickers.includes(ticker))
          .reduce((sum, holding) => sum + holding.weightPct, 0),
        color: SLICE_PALETTE[index],
        description: tickers.join(', '),
      })),
    }
  }
  if (slug === 'us-sixty-forty' || slug === 'ca-sixty-forty') {
    // The target mix describes strategy roles. Stacked funds can contribute to both.
    return {
      centerLabel: '60/40',
      centerSubLabel: 'Target mix',
      slices: [
        {
          label: 'Equity',
          weightPct: 60,
          color: SLICE_PALETTE[0],
          description: 'U.S. value stocks, global equities and net equity exposure from long/short funds.',
        },
        {
          label: 'Alpha',
          weightPct: 40,
          color: SLICE_PALETTE[1],
          description: slug === 'us-sixty-forty'
            ? 'Managed futures, global macro, systematic premia, merger arbitrage and catastrophe bonds.'
            : 'Managed futures, global macro, systematic premia, merger arbitrage and market-neutral equity.',
        },
      ],
    }
  }
  const barbellBySlug: Record<string, string[]> = {
    'alpha-flagship': ['VFLO', 'RNIN', 'QLD'],
    'ca-alpha-flagship': ['VFLO', 'FINN.NE'],
    'us-personal': ['VFLO', 'RNIN', 'QLD'],
    'ca-personal': ['VFLO', 'RNIN', 'FINN.NE'],
  }
  const barbell = barbellBySlug[slug]
  if (barbell) {
    const personal = slug === 'us-personal' || slug === 'ca-personal'
    const isCanadian = slug === 'ca-personal' || slug === 'ca-alpha-flagship'
    const longShortTickers = ['ORR', 'CLSE', 'GATR', 'PFAE.TO']
    const equityFund = isCanadian ? 'USSL.TO' : 'SSO'
    const longShortNames = holdings.filter(({ ticker }) => longShortTickers.includes(ticker))
      .map(({ ticker }) => ticker).join(', ')
    if (holdings.some(({ ticker }) => ticker === equityFund)) longShortTickers.push(equityFund)
    const hasGlobalEquity = slug === 'ca-personal' && holdings.some(({ ticker }) => ticker === 'HEQL.TO')
    if (hasGlobalEquity) longShortTickers.push('HEQL.TO')
    const equityDescription = hasGlobalEquity
      ? 'USSL.TO and HEQL.TO add 1.25× exposure to the S&P 500 and global stocks to raise portfolio beta.'
      : `${equityFund} adds ${isCanadian ? '1.25×' : '2× daily'} S&P 500 exposure to raise portfolio beta.`
    const groups = [
      { label: 'Value and growth barbell', tickers: barbell },
      { label: 'Managed futures', tickers: ['MATE'] },
      { label: 'Long/short equity', tickers: longShortTickers },
    ]
    if (slug === 'alpha-flagship' && holdings.some(({ ticker }) => ticker === 'ILS')) {
      groups.push({ label: 'Catastrophe bonds', tickers: ['ILS'] })
    }
    return {
      centerLabel: personal ? 'My portfolio' : 'Alpha Flagship',
      centerSubLabel: `${groups.length} sleeves`,
      slices: groups.map(({ label, tickers }, index) => ({
        label,
        color: SLICE_PALETTE[index],
        weightPct: holdings.filter((holding) => tickers.includes(holding.ticker))
          .reduce((sum, holding) => sum + holding.weightPct, 0),
        description: tickers.includes(equityFund)
          ? `${longShortNames} provide long/short exposure. ${equityDescription}`
          : tickers.filter((ticker) => holdings.some((holding) => holding.ticker === ticker)).join(', '),
      })),
    }
  }
  if (slug === 'ca-factor-growth-value' || slug === 'us-factor-growth-value') {
    const isUs = slug === 'us-factor-growth-value'
    const groups = [
      { label: 'Growth', tickers: isUs ? ['QLD'] : ['QQQL.TO', 'FINN.NE'], color: SLICE_PALETTE[0] },
      { label: 'Value', tickers: isUs ? ['ORR', 'VFLO', 'RNIN', 'COPY'] : ['ORR', 'VFLO', 'RNIN'], color: SLICE_PALETTE[1] },
    ]
    return {
      centerLabel: 'Factor',
      centerSubLabel: 'Growth & Value',
      slices: groups.map(({ label, tickers, color }) => ({
        label,
        color,
        weightPct: holdings.filter((holding) => tickers.includes(holding.ticker))
          .reduce((sum, holding) => sum + holding.weightPct, 0),
        description: tickers.join(', '),
      })),
    }
  }
  const custom = CUSTOM_PIE_CONFIG[slug]
  if (custom) return custom
  if (slug === 'long-short-equity' || slug === 'ca-international') {
    const isCanadian = slug === 'ca-international'
    const groups = [
      { label: 'Long/short equity', tickers: isCanadian ? ['ORR', 'PFAE.TO', 'ATSX.TO', 'PFLS.TO'] : ['ORR', 'CLSE', 'GATR'] },
      { label: isCanadian ? 'Leveraged equity' : 'Leveraged S&P 500', tickers: isCanadian ? ['SSO', 'HEQL.TO', 'QQQL.TO'] : ['SSO'] },
    ]
    return {
      centerLabel: 'Equity',
      centerSubLabel: '2 sleeves',
      slices: groups.map(({ label, tickers }, index) => ({
        label,
        color: SLICE_PALETTE[index],
        weightPct: holdings.filter(h => tickers.includes(h.ticker)).reduce((sum, h) => sum + h.weightPct, 0),
        description: tickers.join(', '),
      })),
    }
  }
  const slices = buildPairedSlices(holdings, slug)
  return { slices, centerLabel: 'Growth', centerSubLabel: 'shared core' }
}
