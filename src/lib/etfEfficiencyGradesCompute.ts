import { alphaLetterFromScorePp, capitalLetterFromScorePp, provisionalEtfGrade } from '@/lib/etfEfficiencyGrade'
import type { EtfDynamicDef, EtfDynamicEfficiencyDef } from '@/lib/etfDynamicRegistryTypes'
import { CAD_SPY_PROXY_SYMBOL, isCadListedSymbol } from '@/lib/cadUsdConversion'
import { isAllowedEtfChartSymbol } from '@/lib/etfChartSymbols'
import { EFFICIENCY_PROVISIONAL_FOOTNOTE } from '@/lib/etfEfficiencyTooltipFraming'
import {
  ETF_STACK_EXPOSURE_BY_SLUG,
  type EtfStackExposureConfig,
} from '@/lib/etfStackExposureBySlug'
import { nyTradingDayKey } from '@/lib/portfolioMath'
import { fetchDailySeries, type PriceSeries } from '@/lib/yahooFinance'

/** Partial override merged onto static `efficiency` (grades + optional footnotes). */
export type MonthlyEfficiencyGradePatch = {
  capital?: { grade: string }
  alpha?: { grade: string }
  recent?: { threeMonthGap: number; sixMonthGap: number; historyMonths: number }
  footnotes?: string[]
}

export type MonthlyEfficiencySnapshot = {
  monthKey: string
  us: Record<string, MonthlyEfficiencyGradePatch | null>
  ca: Record<string, MonthlyEfficiencyGradePatch | null>
}

function alignedCloseSeries(
  etf: PriceSeries,
  bench: PriceSeries,
  market: PriceSeries = bench
): { etf: number[]; bench: number[]; market: number[]; timestamps: number[] } | null {
  // Yahoo `max` bars often differ by 1s across symbols; align by UTC day bucket, not raw second.
  const dayKey = (tsSec: number) => Math.floor(tsSec / 86400)
  // Monthly grades must use completed sessions even if Yahoo includes a live quote.
  const today = dayKey(Date.parse(nyTradingDayKey(Date.now() / 1000)) / 1000)
  const benchByTs = new Map<number, { ts: number; px: number }>()
  for (let i = 0; i < bench.timestamps.length; i++) {
    const ts = bench.timestamps[i]!
    const px = bench.prices[i]!
    if (!Number.isFinite(px) || px <= 0) continue
    benchByTs.set(dayKey(ts), { ts, px })
  }
  const marketByDay = new Map<number, number>()
  if (market !== bench) {
    for (let i = 0; i < market.timestamps.length; i++) {
      const px = market.prices[i]!
      if (Number.isFinite(px) && px > 0) marketByDay.set(dayKey(market.timestamps[i]!), px)
    }
  }
  const marketC: number[] = []
  const etfC: number[] = []
  const benchC: number[] = []
  const tsList: number[] = []
  for (let i = 0; i < etf.timestamps.length; i++) {
    const t = etf.timestamps[i]!
    if (dayKey(t) >= today) break
    const e = etf.prices[i]!
    const b = benchByTs.get(dayKey(t))
    const m = market === bench ? b?.px : marketByDay.get(dayKey(t))
    if (b == null || m == null || !Number.isFinite(e) || e <= 0) continue
    marketC.push(m)
    etfC.push(e)
    benchC.push(b.px)
    // Shared day key is enough for history windows; keep ETF timestamp for monotonic ordering.
    tsList.push(t)
  }
  if (etfC.length < 60 || tsList.length < 2) return null
  return {
    etf: etfC,
    bench: benchC,
    market: marketC,
    timestamps: tsList,
  }
}

function cagrFromCloses(closes: number[]): number | null {
  const tradingIntervals = closes.length - 1
  if (closes.length < 2 || tradingIntervals < 60) return null
  const first = closes[0]!
  const last = closes[closes.length - 1]!
  if (first <= 0 || last <= 0) return null
  const years = tradingIntervals / 252
  return (last / first) ** (1 / years) - 1
}

function betaFromAlignedCloses(etfCloses: number[], benchCloses: number[]): number | null {
  if (etfCloses.length !== benchCloses.length || etfCloses.length < 20) return null
  const etfRet: number[] = []
  const benchRet: number[] = []
  for (let i = 1; i < etfCloses.length; i++) {
    const e0 = etfCloses[i - 1]
    const e1 = etfCloses[i]
    const b0 = benchCloses[i - 1]
    const b1 = benchCloses[i]
    if (!e0 || !e1 || !b0 || !b1 || e0 <= 0 || b0 <= 0) continue
    etfRet.push(e1 / e0 - 1)
    benchRet.push(b1 / b0 - 1)
  }
  if (etfRet.length < 20 || etfRet.length !== benchRet.length) return null
  const meanE = etfRet.reduce((s, x) => s + x, 0) / etfRet.length
  const meanB = benchRet.reduce((s, x) => s + x, 0) / benchRet.length
  let cov = 0
  let varB = 0
  for (let i = 0; i < etfRet.length; i++) {
    cov += (etfRet[i]! - meanE) * (benchRet[i]! - meanB)
    varB += (benchRet[i]! - meanB) ** 2
  }
  if (varB <= 0) return null
  const beta = cov / varB
  return beta === 0 ? 0.01 : beta
}

function monthsBefore(end: number, months: number): number {
  const date = new Date(end * 1000)
  const year = date.getUTCFullYear()
  const month = date.getUTCMonth() - months
  const lastDay = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  return Date.UTC(year, month, Math.min(date.getUTCDate(), lastDay)) / 1000
}

function averageAnnualYieldInWindow(
  annualYieldSeries: PriceSeries,
  fromTsSec: number,
  toTsSec: number
): number | null {
  if (toTsSec <= fromTsSec) return null
  const vals: number[] = []
  for (let i = 0; i < annualYieldSeries.timestamps.length; i++) {
    const ts = annualYieldSeries.timestamps[i]!
    if (ts < fromTsSec || ts > toTsSec) continue
    const yPct = annualYieldSeries.prices[i]!
    if (!Number.isFinite(yPct)) continue
    const y = yPct / 100
    if (y > -0.05 && y < 0.3) vals.push(y)
  }
  if (vals.length < 10) return null
  return vals.reduce((s, x) => s + x, 0) / vals.length
}

function alphaScorePpWithBetaBonus(baseScorePp: number, beta: number | null): number {
  if (baseScorePp <= 0 || beta == null) return baseScorePp
  const absBeta = Math.abs(beta)
  // Reward near-market-neutral alpha sleeves; fades to 0 at |beta|>=0.8.
  const lowBetaBonusPp = Math.max(0, (0.8 - absBeta) * 2.5)
  // Extra credit for defensive negative-beta alpha when it clears hurdle.
  const negativeBetaBonusPp = beta < 0 ? absBeta * 5.0 : 0
  return baseScorePp + lowBetaBonusPp + negativeBetaBonusPp
}

function inferStackedEquityBenchmarkSymbol(def: EtfDynamicDef): string {
  const text = `${def.h1Title} ${def.structure ?? ''} ${def.lede}`.toLowerCase()
  if (text.includes('nasdaq-100') || text.includes('nasdaq 100')) return 'QQQ'
  if (isCadListedSymbol(def.yahooSymbol)) return 'VFV.TO'
  return 'SPY'
}

function capitalMarketBenchmarkSymbol(def: EtfDynamicDef, slug?: string): string {
  const mapped = slug ? ETF_STACK_EXPOSURE_BY_SLUG[slug]?.capitalMarketBenchmarkSymbol : undefined
  if (mapped) return mapped
  return isCadListedSymbol(def.yahooSymbol) ? 'VFV.TO' : 'SPY'
}

function buildSyntheticBlendSeries(
  a: PriceSeries,
  b: PriceSeries,
  weightA: number,
  weightB: number
): PriceSeries | null {
  const dayKey = (tsSec: number) => Math.floor(tsSec / 86400)
  const aByDay = new Map<number, { ts: number; px: number }>()
  const bByDay = new Map<number, { ts: number; px: number }>()
  for (let i = 0; i < a.timestamps.length; i++) {
    const ts = a.timestamps[i]!
    const px = a.prices[i]!
    if (!Number.isFinite(px) || px <= 0) continue
    aByDay.set(dayKey(ts), { ts, px })
  }
  for (let i = 0; i < b.timestamps.length; i++) {
    const ts = b.timestamps[i]!
    const px = b.prices[i]!
    if (!Number.isFinite(px) || px <= 0) continue
    bByDay.set(dayKey(ts), { ts, px })
  }
  const days = [...aByDay.keys()].filter((d) => bByDay.has(d)).sort((x, y) => x - y)
  if (days.length < 60) return null
  const timestamps: number[] = []
  const prices: number[] = []
  let synthPx = 100
  for (let i = 0; i < days.length; i++) {
    const day = days[i]!
    const aNow = aByDay.get(day)!
    const bNow = bByDay.get(day)!
    if (i === 0) {
      timestamps.push(Math.max(aNow.ts, bNow.ts))
      prices.push(synthPx)
      continue
    }
    const prevDay = days[i - 1]!
    const aPrev = aByDay.get(prevDay)!
    const bPrev = bByDay.get(prevDay)!
    const retA = aNow.px / aPrev.px - 1
    const retB = bNow.px / bPrev.px - 1
    const blendRet = weightA * retA + weightB * retB
    synthPx *= 1 + blendRet
    timestamps.push(Math.max(aNow.ts, bNow.ts))
    prices.push(synthPx)
  }
  return {
    symbol: `${a.symbol}:${weightA.toFixed(4)}+${b.symbol}:${weightB.toFixed(4)}`,
    timestamps,
    prices,
  }
}

function stackNotionalByAssetClass(mapped: EtfStackExposureConfig): { equity: number; nonEquity: number } {
  let equity = 0
  let nonEquity = 0
  for (const c of mapped.components) {
    if (c.assetClass === 'equity') equity += c.pct
    else nonEquity += c.pct
  }
  return { equity, nonEquity }
}

async function fetchBlendFromLegs(
  legs: Array<{ symbol: string; weightPct: number }>,
  spyShared?: PriceSeries
): Promise<PriceSeries | null> {
  if (legs.length < 2) return null
  const [aLeg, bLeg] = legs
  const [a, b] = await Promise.all([
    aLeg.symbol === 'SPY' && spyShared ? Promise.resolve(spyShared) : fetchDailySeries(aLeg.symbol, '5y'),
    fetchDailySeries(bLeg.symbol, '5y'),
  ])
  return buildSyntheticBlendSeries(a, b, aLeg.weightPct / 100, bLeg.weightPct / 100)
}

/** Equity-only synthetic core for mapped stacks (capital + residual alpha). */
async function getEquityOnlyStackedCoreBenchmarkSeries(
  mapped: EtfStackExposureConfig,
  def: EtfDynamicDef,
  spyShared?: PriceSeries
): Promise<PriceSeries | null> {
  if (mapped.equityCoreBenchmarkBlend && mapped.equityCoreBenchmarkBlend.length >= 2) {
    return fetchBlendFromLegs(mapped.equityCoreBenchmarkBlend, spyShared)
  }
  if (mapped.equityCoreBenchmarkSymbol) {
    const sym = mapped.equityCoreBenchmarkSymbol
    if (sym === 'SPY' && spyShared) return spyShared
    return fetchDailySeries(sym, '5y')
  }
  if (mapped.coreBenchmarkSymbol) {
    if (mapped.coreBenchmarkSymbol === 'SPY' && spyShared) return spyShared
    return fetchDailySeries(mapped.coreBenchmarkSymbol, '5y')
  }
  const benchSymbol = inferStackedEquityBenchmarkSymbol(def)
  if (benchSymbol === 'SPY' && spyShared) return spyShared
  return fetchDailySeries(benchSymbol, '5y')
}

/** Non–equity-only stacks: anchor series for beta / hurdle path (e.g. crypto blend). */
async function getMappedNonEquityBenchmarkSeries(
  mapped: EtfStackExposureConfig,
  spyShared?: PriceSeries
): Promise<PriceSeries | null> {
  if (mapped.coreBenchmarkBlend && mapped.coreBenchmarkBlend.length >= 2) {
    return fetchBlendFromLegs(mapped.coreBenchmarkBlend, spyShared)
  }
  if (mapped.coreBenchmarkSymbol) {
    const sym = mapped.coreBenchmarkSymbol
    if (sym === 'SPY' && spyShared) return spyShared
    return fetchDailySeries(sym, '5y')
  }
  return null
}

function inferLines(staticEff: EtfDynamicEfficiencyDef | undefined): {
  hasCapital: boolean
  hasAlpha: boolean
} {
  if (!staticEff) return { hasCapital: true, hasAlpha: true }
  return {
    hasCapital: staticEff.capital != null,
    hasAlpha: staticEff.alpha != null,
  }
}

type AlignedPrices = NonNullable<ReturnType<typeof alignedCloseSeries>>

/** Each period uses actual returns from the last trading close on or before its start date. */
export function recentPerformanceGap(
  aligned: AlignedPrices,
  rf: PriceSeries,
  months: 3 | 6,
  equityOnly: boolean,
  equityScale: number | null
): number {
  const { timestamps } = aligned
  const last = timestamps[timestamps.length - 1]!
  const cutoff = monthsBefore(last, months)
  let start = timestamps.findIndex(ts => ts >= cutoff)
  if (start > 0 && timestamps[start]! >= cutoff + 86400) start--
  const periodReturn = (prices: number[]) => prices[prices.length - 1]! / prices[start]! - 1
  const fundReturn = periodReturn(aligned.etf)
  if (equityOnly) return (fundReturn - periodReturn(aligned.market)) * 100

  const cash = averageAnnualYieldInWindow(rf, timestamps[start]!, last) ?? 0.03
  const overlay = equityScale == null ? 0 : Math.min(1, equityScale) * periodReturn(aligned.bench)
  const financing = equityScale == null ? 0 : 0.0175
  return (fundReturn - overlay - (cash + financing) * months / 12) * 100
}

export async function computeMonthlyEfficiencyPatchForSlug(
  def: EtfDynamicDef,
  staticEff: EtfDynamicEfficiencyDef | undefined,
  /** Reuse the same five-year SPY history across tickers. */
  spyShared?: PriceSeries,
  rfShared?: PriceSeries,
  slug?: string
): Promise<MonthlyEfficiencyGradePatch | null> {
  if (def.monthlyGradeRecompute === false) return null

  const sym = def.yahooSymbol.trim()
  if (!isAllowedEtfChartSymbol(sym)) return null

  const inferred = inferLines(staticEff)
  let hasCapital = inferred.hasCapital
  let hasAlpha = inferred.hasAlpha

  const mapped = slug ? ETF_STACK_EXPOSURE_BY_SLUG[slug] : undefined
  let equityN = 0
  let nonEquityN = 0
  if (mapped) {
    const { equity, nonEquity } = stackNotionalByAssetClass(mapped)
    equityN = equity
    nonEquityN = nonEquity
    hasCapital = inferred.hasCapital && equityN > 0
    hasAlpha = inferred.hasAlpha && nonEquityN > 0
  }

  const equityOnlyByCategory = [
    'factor',
    'factor-momentum',
    'factor-value',
    'factor-active',
    'long-short',
  ].includes(def.hubCategoryId)
  const mappedStackResidual =
    !equityOnlyByCategory && Boolean(mapped && equityN > 0 && nonEquityN > 0)
  const mappedStackNonEquityOnly =
    !equityOnlyByCategory && Boolean(mapped && equityN === 0 && nonEquityN > 0)

  let etf: PriceSeries
  let benchmark: PriceSeries
  let market: PriceSeries | undefined
  let rf: PriceSeries
  try {
    // Grade on live history up to ~5Y with dense daily bars (Yahoo `max` can be sparse).
    etf = await fetchDailySeries(sym, '5y')
    if (mappedStackNonEquityOnly) {
      const nb = await getMappedNonEquityBenchmarkSeries(mapped!, spyShared)
      if (!nb) return null
      benchmark = nb
    } else {
      const marketSym = mapped
        ? capitalMarketBenchmarkSymbol(def, slug)
        : isCadListedSymbol(sym) ? CAD_SPY_PROXY_SYMBOL : 'SPY'
      market = marketSym === 'SPY' && spyShared ? spyShared : await fetchDailySeries(marketSym, '5y')
      benchmark = market
      if (mappedStackResidual) {
        const core = await getEquityOnlyStackedCoreBenchmarkSeries(mapped!, def, spyShared)
        if (!core) return null
        benchmark = core
      }
    }
    rf = rfShared ?? (await fetchDailySeries('^IRX', '5y'))
  } catch {
    return null
  }

  const aligned = alignedCloseSeries(etf, benchmark, market)
  if (!aligned) return null

  const { timestamps } = aligned
  const first = timestamps[0]!
  const last = timestamps[timestamps.length - 1]!
  const beta = betaFromAlignedCloses(aligned.etf, aligned.bench)
  if (equityOnlyByCategory && beta != null) {
    hasAlpha = beta < 0.8
    hasCapital = !hasAlpha
  }

  const patch: MonthlyEfficiencyGradePatch = {}
  if (first >= monthsBefore(last, 4) + 86400) {
    if (hasCapital) patch.capital = { grade: 'N/A' }
    if (hasAlpha) patch.alpha = { grade: 'N/A' }
    return patch.capital || patch.alpha ? patch : null
  }

  const etfCagr = cagrFromCloses(aligned.etf)
  const coreCagr = cagrFromCloses(aligned.bench)
  const marketCagr = cagrFromCloses(aligned.market)
  if (etfCagr == null || coreCagr == null || marketCagr == null) return null

  const provisional = first >= monthsBefore(last, 12) + 86400
  const equityScale = mappedStackResidual ? equityN / 100 : null
  if (provisional) {
    patch.footnotes = [EFFICIENCY_PROVISIONAL_FOOTNOTE]
  } else {
    const historyMonths = Math.min(60, Math.max(12, (last - first) / (86400 * 30.44)))
    patch.recent = {
      historyMonths,
      threeMonthGap: recentPerformanceGap(aligned, rf, 3, hasCapital && !hasAlpha, equityScale),
      sixMonthGap: recentPerformanceGap(aligned, rf, 6, hasCapital && !hasAlpha, equityScale),
    }
  }

  if (hasCapital) {
    const equityReturn = equityScale == null ? etfCagr : coreCagr * equityScale
    const grade = capitalLetterFromScorePp((equityReturn - marketCagr) * 100)
    patch.capital = { grade: provisional ? provisionalEtfGrade(grade) : grade }
  }
  if (hasAlpha) {
    const riskFree = averageAnnualYieldInWindow(rf, first, last) ?? 0.03
    const overlay = equityScale == null ? 0 : Math.min(1, equityScale)
    const financing = equityScale == null ? 0 : 0.0175
    const excess = (etfCagr - overlay * coreCagr - riskFree - financing) * 100
    const score = alphaScorePpWithBetaBonus(excess, beta == null ? null : beta - overlay)
    const grade = alphaLetterFromScorePp(score)
    patch.alpha = { grade: provisional ? provisionalEtfGrade(grade) : grade }
  }
  return patch
}
