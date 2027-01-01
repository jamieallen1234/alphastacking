import { unstable_cache } from 'next/cache'
import { formatEtfMetric } from '@/lib/etfPageFormat'
import {
  fetchDailySeries,
  fetchFirstTradeDateSec,
  type PriceSeries,
  type YahooRange,
} from '@/lib/yahooFinance'
import { comparisonCloses, matchedReturnStats } from '@/lib/etfDailyReturns'
import { isCadListedSymbol, convertUsdPricesToCad, USDCAD_YAHOO_SYMBOL } from '@/lib/cadUsdConversion'
import { isAllowedEtfChartSymbol, type EtfChartYahooSymbol } from '@/lib/etfChartSymbols'
import { fetchGatrPredecessorHistory, GATR_LISTING_SEC, GATR_PREDECESSOR_START_SEC } from '@/lib/gatrPredecessorHistory'
import { buildPreInceptionProductStackMerge } from '@/lib/syntheticProxyMerge'

const DAY = 86400
const START_NOTIONAL = 10_000

export interface EtfChartPayload {
  symbol: string
  range: YahooRange
  chartStartDate: string
  timestamps: number[]
  values: number[]
  /** Values are in dollars per share instead of dollars per $10,000 invested. */
  valueBasis?: 'adjusted-share-price'
  totalReturnPercent: number | null
  /** One-year beta against SPY in the listing currency. */
  beta1y: number | null
  /** Pearson correlation of the same matched returns used for beta. */
  spyCorrelation1y: number | null
  /** Yahoo first session (unix sec); drives disabling long chart ranges for new listings. */
  firstListedTsSec: number | null
  /** Start of documented predecessor history when the chart includes a fund conversion. */
  historyStartTsSec?: number
}

/** Safe empty series when Yahoo is unavailable or symbol is not chartable (SSR must not 500). */
export function emptyEtfChartPayload(symbol: string, range: YahooRange = '1y'): EtfChartPayload {
  return {
    symbol: symbol.trim().toUpperCase() || '—',
    range,
    chartStartDate: '—',
    timestamps: [],
    values: [],
    totalReturnPercent: null,
    beta1y: null,
    spyCorrelation1y: null,
    firstListedTsSec: null,
  }
}

function formatNyDate(tsSec: number): string {
  return new Date(tsSec * 1000).toLocaleDateString('en-CA', {
    timeZone: 'America/New_York',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  })
}

function isRecoverableEmptySeriesError(err: unknown): boolean {
  const msg = err instanceof Error ? err.message : String(err)
  return msg.includes('No price data') || msg.includes('No usable closes')
}

async function buildEtfChartPayload(
  yahooSymbol: string,
  range: YahooRange
): Promise<EtfChartPayload> {
  let effectiveRange: YahooRange = range
  let listedSeries: PriceSeries
  const hasPredecessor = yahooSymbol === 'GATR'
  const showSharePrice = yahooSymbol === 'TQQQ'
  const firstListed = fetchFirstTradeDateSec(yahooSymbol).catch((): null => null)
  async function loadListedSeries(requestedRange: YahooRange): Promise<PriceSeries> {
    if (requestedRange !== 'max') return fetchDailySeries(yahooSymbol, requestedRange)
    const fromSec = hasPredecessor ? GATR_LISTING_SEC : showSharePrice ? await firstListed : null
    if (fromSec == null) return fetchDailySeries(yahooSymbol, requestedRange)
    return fetchDailySeries(yahooSymbol, requestedRange, {
      fromSec,
      toSec: Math.floor(Date.now() / 1000),
    })
  }
  try {
    listedSeries = await loadListedSeries(range)
  } catch (err) {
    if (range === 'max' || !isRecoverableEmptySeriesError(err)) throw err
    listedSeries = await loadListedSeries('max')
    effectiveRange = 'max'
  }
  const [fx, benchmarkSeries, firstListedTsSec, predecessor] = await Promise.all([
    range === '1y' && isCadListedSymbol(yahooSymbol) ? fetchDailySeries(USDCAD_YAHOO_SYMBOL, '1y') : null,
    range === '1y' ? fetchDailySeries('SPY', '1y') : null,
    firstListed,
    hasPredecessor ? fetchGatrPredecessorHistory(effectiveRange).catch(() => null) : null,
  ])
  const series = predecessor
    ? buildPreInceptionProductStackMerge(listedSeries, [predecessor], { grossExposurePct: 100 }).series
    : listedSeries

  const first = series.prices[0]
  const last = series.prices[series.prices.length - 1]

  const values = !showSharePrice && first && first > 0
    ? series.prices.map((price) => (price / first) * START_NOTIONAL)
    : series.prices

  const { beta1y, spyCorrelation1y } = benchmarkSeries
    ? computeSpyMetrics(series, fx ? convertUsdPricesToCad(benchmarkSeries, fx) : benchmarkSeries)
    : await getCachedEtfChart(yahooSymbol, '1y')

  return {
    symbol: series.symbol,
    range: effectiveRange,
    chartStartDate: formatNyDate(series.timestamps[0]!),
    timestamps: series.timestamps,
    values,
    ...(showSharePrice ? { valueBasis: 'adjusted-share-price' as const } : {}),
    totalReturnPercent: first && last && first > 0 ? ((last / first - 1) * 100) : null,
    beta1y,
    spyCorrelation1y,
    firstListedTsSec,
    ...(predecessor ? { historyStartTsSec: GATR_PREDECESSOR_START_SEC } : {}),
  }
}

const etfChartLoaderBySymbolRange = new Map<string, () => Promise<EtfChartPayload>>()

function getEtfChartCachedLoader(
  sym: EtfChartYahooSymbol,
  range: YahooRange
): () => Promise<EtfChartPayload> {
  const k = `${sym}\t${range}`
  let loader = etfChartLoaderBySymbolRange.get(k)
  if (!loader) {
    const cached = unstable_cache(
      async () => buildEtfChartPayload(sym, range),
      ['etf-chart', 'v9-spy-correlation', 'v5-first-listed', 'notional-10k', 'adj-close', 'beta-1y', sym, range,
        ...(sym === 'TQQQ' ? ['daily-adjusted-share-price'] : []),
      ],
      { revalidate: DAY }
    )
    // ETF pages, portfolio tables and pairings can request the same listing concurrently.
    let pending: Promise<EtfChartPayload> | undefined
    loader = () => {
      pending ??= cached().finally(() => { pending = undefined })
      return pending
    }
    etfChartLoaderBySymbolRange.set(k, loader)
  }
  return loader
}

/** Cached ETF price series with one-year beta and correlation against SPY. */
export async function getCachedEtfChart(
  yahooSymbol: string,
  range: YahooRange = '1y'
): Promise<EtfChartPayload> {
  const sym = yahooSymbol.toUpperCase() as EtfChartYahooSymbol
  if (!isAllowedEtfChartSymbol(sym)) {
    return emptyEtfChartPayload(yahooSymbol, range)
  }
  try {
    return await getEtfChartCachedLoader(sym, range)()
  } catch {
    return emptyEtfChartPayload(sym, range)
  }
}

/** Use adjusted closes for ETF comparisons, including GATRX before its conversion to GATR. */
export async function getEtfComparisonPrices(symbol: string): Promise<PriceSeries | null> {
  if (symbol !== 'GATR') return fetchDailySeries(symbol, '1y').catch(() => null)
  const chart = await getCachedEtfChart(symbol, '1y')
  if (chart.range !== '1y') return null
  return { symbol, timestamps: chart.timestamps, prices: chart.values }
}

/** MATE historically used `max` default in one path; keep 1y for hub parity. */
export async function getCachedMateChart(range: YahooRange = '1y') {
  return getCachedEtfChart('MATE', range)
}

export async function getCachedHdgeChart(range: YahooRange = '1y') {
  return getCachedEtfChart('HDGE.TO', range)
}

export async function getCachedRssyChart(range: YahooRange = '1y') {
  return getCachedEtfChart('RSSY', range)
}

export async function getCachedPfmnChart(range: YahooRange = '1y') {
  return getCachedEtfChart('PFMN.TO', range)
}

export async function getCachedHfgmChart(range: YahooRange = '1y') {
  return getCachedEtfChart('HFGM', range)
}

export async function getCachedArbChart(range: YahooRange = '1y') {
  return getCachedEtfChart('ARB.TO', range)
}

export async function getCachedBaaaChart(range: YahooRange = '1y') {
  return getCachedEtfChart('BAAA.TO', range)
}

function computeSpyMetrics(etf: PriceSeries, spy: PriceSeries) {
  const stats = matchedReturnStats(comparisonCloses(etf), comparisonCloses(spy))
  return {
    beta1y: stats ? Number(formatEtfMetric(stats.beta)) : null,
    spyCorrelation1y: stats?.correlation ?? null,
  }
}
