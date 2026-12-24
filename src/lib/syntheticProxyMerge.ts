import { CAD_UNHEDGED_SP500_PROXY_SYMBOL } from '@/lib/cadUsdConversion'
import { dayKeyToUtcNoonUnix, nyTradingDayKey, seriesToNyDayPriceMap } from '@/lib/portfolioMath'
import { STACKED_PRODUCT_PROXY_ANNUAL_BORROW_PER_OVERLAY_SLICE } from '@/lib/syntheticChartConstants'
import type { PriceSeries } from '@/lib/yahooFinance'
import { fetchFirstTradeDateSec } from '@/lib/yahooFinance'
import { GATR_PREDECESSOR_START_SEC, GATR_PREDECESSOR_SYMBOL } from '@/lib/gatrPredecessorHistory'

export interface SyntheticProxyModeling {
  firstRealNyDay: string
}

export interface LeveredUnderlyingMergeResult {
  series: PriceSeries
  modeling: SyntheticProxyModeling | null
}

/**
 * Pre–first-real target: chained daily returns `leverage × r_underlying − annualDrag/252`.
 * Underlying prices must be Yahoo **adjusted** closes: daily `r_underlying` is **total return**
 * (dividends reinvested per Yahoo’s adjustment). `leverage × r` scales that entire TR — including
 * the dividend/reinvestment piece — by the notional factor (e.g. 1.25× for HEQL vs HEQT).
 * From first overlapping real target session onward: actual closes, scaled continuous at the
 * synthetic anchor (same pattern as NTSD).
 */
export function buildLeveredUnderlyingMergeSeries(
  target: PriceSeries,
  underlying: PriceSeries,
  leverage: number,
  annualDrag: number,
  /** If set, first “real” target day is the earliest common session on or after this (YYYY-MM-DD). */
  firstRealNyFloor?: string
): LeveredUnderlyingMergeResult {
  const undM = seriesToNyDayPriceMap(underlying)
  const tarM = seriesToNyDayPriceMap(target)
  const undDays = [...undM.keys()].sort()

  const onCommon = undDays.filter((d) => tarM.has(d)).sort()
  if (onCommon.length === 0) {
    throw new Error('No overlapping target/underlying sessions for synthetic merge')
  }

  const dataFirst = onCommon[0]!
  const firstReal =
    firstRealNyFloor != null
      ? (onCommon.find((d) => d >= firstRealNyFloor) ?? dataFirst)
      : dataFirst
  const preDays = undDays.filter((d) => d < firstReal)
  const dragDaily = annualDrag / 252

  if (preDays.length === 0) {
    return { series: target, modeling: null }
  }

  const filledTar = forwardFillTargetOnUnderlyingDays(undDays, tarM, firstReal)
  const rFirst = filledTar.get(firstReal)
  if (rFirst == null || rFirst <= 0) {
    throw new Error('Invalid target price on first real overlap day')
  }

  const mergedMap = new Map<string, number>()
  let syn = 100

  for (let i = 0; i < preDays.length; i++) {
    const d = preDays[i]!
    if (i > 0) {
      const prev = preDays[i - 1]!
      const u0 = undM.get(prev)!
      const u1 = undM.get(d)!
      if (u0 > 0 && u1 > 0) {
        const ru = u1 / u0 - 1
        syn *= 1 + leverage * ru - dragDaily
      }
    }
    mergedMap.set(d, syn)
  }

  const synBeforeReal = syn
  const postDays = undDays.filter((d) => d >= firstReal)
  for (const d of postDays) {
    const r = filledTar.get(d)
    if (r != null && r > 0) {
      mergedMap.set(d, synBeforeReal * (r / rFirst))
    }
  }

  const sortedKeys = [...mergedMap.keys()].sort()
  const timestamps: number[] = []
  const prices: number[] = []
  for (const d of sortedKeys) {
    const p = mergedMap.get(d)
    if (p != null && p > 0) {
      timestamps.push(dayKeyToUtcNoonUnix(d))
      prices.push(p)
    }
  }

  if (timestamps.length < 2) {
    throw new Error('Merged synthetic target series has insufficient points')
  }

  return {
    series: { symbol: target.symbol, timestamps, prices },
    modeling: { firstRealNyDay: firstReal },
  }
}

function forwardFillTargetOnUnderlyingDays(
  undDaysSorted: string[],
  tarM: Map<string, number>,
  firstReal: string
): Map<string, number> {
  const out = new Map<string, number>()
  let last: number | null = null
  for (const d of undDaysSorted) {
    const v = tarM.get(d)
    if (v != null && v > 0) last = v
    if (d >= firstReal && last != null) {
      out.set(d, last)
    }
  }
  return out
}

/**
 * Blends two or more price series by weight using daily returns. Weights may be negative to
 * simulate a short leg (e.g. 0.5 CLSE + 0.5 AVUV - 0.25 IWM).
 * Output starts at 100 on the first shared trading day; all series must be adjusted closes (total return).
 * Days not present in every series are skipped (full intersection across all legs).
 */
export function blendPriceSeriesMulti(legs: { series: PriceSeries; weight: number }[]): PriceSeries {
  if (legs.length < 2) {
    throw new Error('blendPriceSeriesMulti: at least two legs required')
  }
  const maps = legs.map((leg) => seriesToNyDayPriceMap(leg.series))
  const days = [...maps[0]!.keys()]
    .filter((d) => maps.every((m) => m.has(d)))
    .sort()

  if (days.length < 2) {
    throw new Error('blendPriceSeriesMulti: insufficient overlapping days across all legs')
  }

  const timestamps: number[] = []
  const prices: number[] = []
  let level = 100
  timestamps.push(dayKeyToUtcNoonUnix(days[0]!))
  prices.push(level)

  for (let i = 1; i < days.length; i++) {
    const prev = days[i - 1]!
    const cur = days[i]!
    const blendedReturn = legs.reduce((sum, leg, j) => {
      const m = maps[j]!
      const r = m.get(cur)! / m.get(prev)! - 1
      return sum + leg.weight * r
    }, 0)
    level *= 1 + blendedReturn
    timestamps.push(dayKeyToUtcNoonUnix(cur))
    prices.push(level)
  }

  const label = legs.map((leg) => `${leg.series.symbol}x${leg.weight}`).join(',')
  return { symbol: `blend(${label})`, timestamps, prices }
}

/**
 * Blends two price series by weight using daily returns.
 * Output starts at 100 on the first shared trading day; both series must be adjusted closes (total return).
 * Days present in only one series are skipped (union intersection).
 */
export function blendPriceSeries(
  a: PriceSeries,
  weightA: number,
  b: PriceSeries,
  weightB: number
): PriceSeries {
  return blendPriceSeriesMulti([
    { series: a, weight: weightA },
    { series: b, weight: weightB },
  ])
}

/** Joint history for HFGM: ASGM launched after HFGM (Aug 2025 vs Apr 2025), so it provides no pre-inception extension. Use HFGM’s own first trade as the effective start. */
export async function hfgmSyntheticOverlapFirstTradeSec(): Promise<number> {
  return fetchFirstTradeDateSec('HFGM')
}

export async function heqlSyntheticOverlapFirstTradeSec(): Promise<number> {
  return fetchFirstTradeDateSec('HEQT.TO')
}

/** USSL 1.25× sleeve: VFV.TO when CAD (unhedged S&P proxy), SPY when USD. Chart benchmark may be XSP.TO separately. */
export async function usslSyntheticOverlapFirstTradeSec(cadDenominated: boolean): Promise<number> {
  return fetchFirstTradeDateSec(cadDenominated ? CAD_UNHEDGED_SP500_PROXY_SYMBOL : 'SPY')
}

/** Nasdaq-100 anchor for pre-listing 1.25× simulation (ZQQ.TO: BMO unhedged CAD Nasdaq-100, inception ~2001). */
export async function qqqlSyntheticOverlapFirstTradeSec(): Promise<number> {
  return fetchFirstTradeDateSec('ZQQ.TO')
}

/** Joint start for multi-leg stacked-product chart proxies (IBIT+GLD, etc.): latest first listing among legs. */
export async function stackedProductProxyOverlapFirstTradeSec(legSymbols: string[]): Promise<number> {
  const secs = await Promise.all(legSymbols.map((s) =>
    s === GATR_PREDECESSOR_SYMBOL ? GATR_PREDECESSOR_START_SEC : fetchFirstTradeDateSec(s)
  ))
  return Math.max(...secs)
}

export type PreInceptionStackMergeOptions = {
  /**
   * Sum of sleeve notionals % from `ETF_STACK_EXPOSURE_BY_SLUG` (e.g. 200 for a 100%+100% stack).
   * Financing drag applies to **max(0, grossExposurePct − 100)** / 100 at `STACKED_PRODUCT_PROXY_ANNUAL_BORROW_PER_OVERLAY_SLICE` / 252.
   */
  grossExposurePct?: number
  /**
   * Multiplier on each pre-inception session's blended leg return. Used to deleverage a proxy fund to
   * the target's gross (e.g. HOLD 1.5x via RSST 2x → 0.75). Defaults to 1.
   */
  legReturnScale?: number
}

/**
 * Pre-inception: multiply stacked-leg daily returns on sessions **before** the target’s first NY day;
 * subtract wholesale financing on **gross exposure above 100%** (`grossExposurePct`); from first real session
 * onward, scale the target’s actual TR to the synthetic anchor (same re-leveling as MATE/RSST).
 */
export type PreInceptionStackMergeResult = {
  series: PriceSeries
  modeling: SyntheticProxyModeling | null
  /** True when proxy-leg returns were spliced before the target’s first listed session. */
  spliced: boolean
}

export function buildPreInceptionProductStackMerge(
  target: PriceSeries,
  legs: PriceSeries[],
  options?: PreInceptionStackMergeOptions
): PreInceptionStackMergeResult {
  if (legs.length < 1) return { series: target, modeling: null, spliced: false }
  const tarM = seriesToNyDayPriceMap(target)
  const tarDays = [...tarM.keys()].sort()
  if (tarDays.length < 1) return { series: target, modeling: null, spliced: false }
  const firstReal = tarDays[0]!
  const rFirst = tarM.get(firstReal)!
  if (rFirst <= 0) return { series: target, modeling: null, spliced: false }

  const legMaps = legs.map((s) => seriesToNyDayPriceMap(s))
  let inter = new Set(legMaps[0]!.keys())
  for (let i = 1; i < legMaps.length; i++) {
    inter = new Set([...inter].filter((d) => legMaps[i]!.has(d)))
  }
  const preDays = [...inter].filter((d) => d < firstReal).sort()
  if (preDays.length < 1) {
    return {
      series: target,
      modeling: { firstRealNyDay: firstReal },
      spliced: false,
    }
  }

  const gross = options?.grossExposurePct ?? 200
  const excessPct = Math.max(0, gross - 100)
  const borrowDragDaily =
    (excessPct / 100) * (STACKED_PRODUCT_PROXY_ANNUAL_BORROW_PER_OVERLAY_SLICE / 252)
  const legReturnScale = options?.legReturnScale ?? 1

  const mergedMap = new Map<string, number>()
  let syn = 100
  mergedMap.set(preDays[0]!, syn)
  for (let i = 1; i < preDays.length; i++) {
    const d0 = preDays[i - 1]!
    const d1 = preDays[i]!
    let factor = 1
    for (const lm of legMaps) {
      const p0 = lm.get(d0)!
      const p1 = lm.get(d1)!
      if (p0 <= 0 || p1 <= 0) return { series: target, modeling: null, spliced: false }
      factor *= p1 / p0
    }
    // Scale the blended leg return to the target's leverage, then apply financing drag.
    syn *= 1 + legReturnScale * (factor - 1) - borrowDragDaily
    mergedMap.set(d1, syn)
  }
  const synBeforeReal = syn

  for (const d of tarDays) {
    const r = tarM.get(d)!
    mergedMap.set(d, synBeforeReal * (r / rFirst))
  }

  const sortedKeys = [...mergedMap.keys()].sort()
  const timestamps: number[] = []
  const prices: number[] = []
  for (const d of sortedKeys) {
    const p = mergedMap.get(d)
    if (p != null && p > 0) {
      timestamps.push(dayKeyToUtcNoonUnix(d))
      prices.push(p)
    }
  }
  if (timestamps.length < 2) return { series: target, modeling: null, spliced: false }

  return {
    series: { symbol: target.symbol, timestamps, prices },
    modeling: { firstRealNyDay: firstReal },
    spliced: true,
  }
}
