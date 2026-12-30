import { unstable_cache } from 'next/cache'
import {
  fetchDailySeries,
  fetchFirstTradeDateSec,
  type PriceSeries,
  type YahooRange,
} from '@/lib/yahooFinance'
import { CAD_SPY_PROXY_SYMBOL, isCadListedSymbol } from '@/lib/cadUsdConversion'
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
  /** 1y OLS beta (listing benchmark). */
  beta1y: number | null
  /** Yahoo first session (unix sec); drives disabling long chart ranges for new listings. */
  firstListedTsSec: number | null
  /** Start of documented predecessor history when the chart includes a fund conversion. */
  historyStartTsSec?: number
}

/** Default benchmark for beta: CAD-listed → CAD-hedged S&P 500 proxy ({@link CAD_SPY_PROXY_SYMBOL}), else SPY. */
export function defaultBetaBenchmarkForSymbol(yahooSymbol: string): string {
  const sym = yahooSymbol.trim().toUpperCase()
  return isCadListedSymbol(sym) ? CAD_SPY_PROXY_SYMBOL : 'SPY'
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
  range: YahooRange,
  betaBenchmarkSymbol: string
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
  const benchmark = betaBenchmarkSymbol.trim().toUpperCase() || defaultBetaBenchmarkForSymbol(yahooSymbol)
  const [benchmarkSeries, firstListedTsSec, predecessor] = await Promise.all([
    fetchDailySeries(benchmark, '1y'),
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

  const beta1y = computeBetaVsBenchmark(listedSeries, benchmarkSeries)

  return {
    symbol: series.symbol,
    range: effectiveRange,
    chartStartDate: formatNyDate(series.timestamps[0]!),
    timestamps: series.timestamps,
    values,
    ...(showSharePrice ? { valueBasis: 'adjusted-share-price' as const } : {}),
    totalReturnPercent: first && last && first > 0 ? ((last / first - 1) * 100) : null,
    beta1y,
    firstListedTsSec,
    ...(predecessor ? { historyStartTsSec: GATR_PREDECESSOR_START_SEC } : {}),
  }
}

const etfChartLoaderBySymbolRange = new Map<string, () => Promise<EtfChartPayload>>()

function getEtfChartCachedLoader(
  sym: EtfChartYahooSymbol,
  range: YahooRange,
  betaBenchmarkSymbol: string
): () => Promise<EtfChartPayload> {
  const benchmark = betaBenchmarkSymbol.trim().toUpperCase() || defaultBetaBenchmarkForSymbol(sym)
  const k = `${sym}\t${range}\t${benchmark}`
  let loader = etfChartLoaderBySymbolRange.get(k)
  if (!loader) {
    loader = unstable_cache(
      async () => buildEtfChartPayload(sym, range, benchmark),
      ['etf-chart', 'v6-beta-benchmark', 'v5-first-listed', 'notional-10k', 'adj-close', 'beta-1y', sym, range, benchmark,
        ...(sym === 'TQQQ' ? ['daily-adjusted-share-price'] : []),
      ],
      { revalidate: DAY }
    )
    etfChartLoaderBySymbolRange.set(k, loader)
  }
  return loader
}

/** Cached ETF price series + 1y regression beta (listing benchmark). */
export async function getCachedEtfChart(
  yahooSymbol: string,
  range: YahooRange = '1y',
  betaBenchmarkSymbol?: string
): Promise<EtfChartPayload> {
  const sym = yahooSymbol.toUpperCase() as EtfChartYahooSymbol
  const benchmark = betaBenchmarkSymbol?.trim().toUpperCase() || defaultBetaBenchmarkForSymbol(sym)
  if (!isAllowedEtfChartSymbol(sym)) {
    return emptyEtfChartPayload(yahooSymbol, range)
  }
  try {
    return await getEtfChartCachedLoader(sym, range, benchmark)()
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

function alignedDailyReturns(
  aTs: number[],
  aPx: number[],
  bTs: number[],
  bPx: number[]
): { aRet: number[]; bRet: number[] } {
  const bByTs = new Map<number, number>()
  for (let i = 1; i < bTs.length; i++) {
    const prev = bPx[i - 1]
    const cur = bPx[i]
    if (prev && cur && prev > 0) {
      bByTs.set(bTs[i]!, cur / prev - 1)
    }
  }

  const aRet: number[] = []
  const bRet: number[] = []
  for (let i = 1; i < aTs.length; i++) {
    const prev = aPx[i - 1]
    const cur = aPx[i]
    if (!prev || !cur || prev <= 0) continue
    const rA = cur / prev - 1
    const rB = bByTs.get(aTs[i]!)
    if (rB == null || !Number.isFinite(rB)) continue
    aRet.push(rA)
    bRet.push(rB)
  }
  return { aRet, bRet }
}

/** OLS beta of ETF daily returns on benchmark returns (aligned by matching session timestamps). */
export function computeBetaVsBenchmark(
  etf: { timestamps: number[]; prices: number[] },
  benchmark: { timestamps: number[]; prices: number[] }
): number | null {
  const { aRet, bRet } = alignedDailyReturns(
    etf.timestamps,
    etf.prices,
    benchmark.timestamps,
    benchmark.prices
  )
  if (aRet.length < 20 || bRet.length !== aRet.length) return null
  const meanA = aRet.reduce((s, x) => s + x, 0) / aRet.length
  const meanB = bRet.reduce((s, x) => s + x, 0) / bRet.length
  let cov = 0
  let varB = 0
  for (let i = 0; i < aRet.length; i++) {
    cov += (aRet[i]! - meanA) * (bRet[i]! - meanB)
    varB += (bRet[i]! - meanB) ** 2
  }
  if (varB <= 0) return null
  return cov / varB
}
