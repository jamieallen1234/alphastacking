import { CA_ETF_DYNAMIC_REGISTRY, US_ETF_DYNAMIC_REGISTRY } from '@/lib/etfDynamicRegistry'
import type { EtfDynamicDef } from '@/lib/etfDynamicRegistryTypes'
import { mergeDynamicEtfEfficiencyWithPatch } from '@/lib/etfDynamicEfficiencyBySlug'
import { getCachedMonthlyEfficiencyPatchForSlug } from '@/lib/getCachedMonthlyEtfEfficiencyGrades'
import { getCachedEtfChart } from '@/lib/getCachedEtfChart'
import { similarEtfSlugsFor, type EtfSimilarityUniverse } from '@/lib/etfSimilarityTags'
import { seriesToNyDayPriceMap } from '@/lib/portfolioMath'
import { fetchDailySeries, type PriceSeries } from '@/lib/yahooFinance'

export type SimilarEtfRow = {
  slug: string
  ticker: string
  name: string
  displayScore: string
  correlation1y: number | null
  mer: string
  aum: string
}

export type PrimarySimilarityHeadline = {
  shortTicker: string
  scoreLabel: string
  grade: string
}

/**
 * Stacked first, else capital (equity) grade, else alpha, else N/A.
 * Matches portfolio builder / page copy expectations.
 */
export function selectSimilarityDisplayGrade(
  eff: EtfDynamicDef['efficiency'] | undefined
): string {
  const pick = (g: string | undefined) => {
    const t = g?.trim()
    if (t && t !== 'N/A') return t
    return null
  }
  return pick(eff?.stacked?.grade) ?? pick(eff?.capital?.grade) ?? pick(eff?.alpha?.grade) ?? 'N/A'
}

/**
 * Human-readable line above the peer list: which score type is shown for the current ETF.
 */
export function buildPrimarySimilarityHeadline(def: EtfDynamicDef): PrimarySimilarityHeadline {
  const eff = def.efficiency
  const shortTicker = def.displayTicker.split('/')[0]!.trim()
  const s = eff?.stacked?.grade?.trim()
  if (s && s !== 'N/A') {
    return { shortTicker, scoreLabel: 'Stacked efficiency score', grade: s }
  }
  const c = eff?.capital?.grade?.trim()
  if (c && c !== 'N/A') {
    return { shortTicker, scoreLabel: 'Equity efficiency score', grade: c }
  }
  const a = eff?.alpha?.grade?.trim()
  if (a && a !== 'N/A') {
    return { shortTicker, scoreLabel: 'Alpha efficiency score', grade: a }
  }
  return { shortTicker, scoreLabel: 'Efficiency score', grade: 'N/A' }
}

function registryForUniverse(universe: EtfSimilarityUniverse) {
  return universe === 'us' ? US_ETF_DYNAMIC_REGISTRY : CA_ETF_DYNAMIC_REGISTRY
}

/** Match both ends of each return interval so a missing close cannot shift a comparison. */
function dailyReturns(series: PriceSeries): Map<string, number> {
  const returns = new Map<string, number>()
  let previous: { day: string; price: number } | undefined
  for (const [day, price] of seriesToNyDayPriceMap(series)) {
    if (previous) returns.set(`${previous.day}/${day}`, price / previous.price - 1)
    previous = { day, price }
  }
  return returns
}

export function dailyReturnCorrelation(primary: Map<string, number>, peer: Map<string, number>): number | null {
  const pairs: [number, number][] = []
  for (const [interval, x] of primary) {
    const y = peer.get(interval)
    if (y != null && Number.isFinite(x) && Number.isFinite(y)) pairs.push([x, y])
  }
  if (pairs.length < 20) return null
  const [firstX, firstY] = pairs[0]!
  if (pairs.every(([x]) => x === firstX) || pairs.every(([, y]) => y === firstY)) return null

  const meanX = pairs.reduce((sum, [x]) => sum + x, 0) / pairs.length
  const meanY = pairs.reduce((sum, [, y]) => sum + y, 0) / pairs.length
  let covariance = 0
  let varianceX = 0
  let varianceY = 0
  for (const [x, y] of pairs) {
    covariance += (x - meanX) * (y - meanY)
    varianceX += (x - meanX) ** 2
    varianceY += (y - meanY) ** 2
  }
  const correlation = covariance / Math.sqrt(varianceX * varianceY)
  return Number.isFinite(correlation) ? Math.max(-1, Math.min(1, correlation)) : null
}

async function loadDailyReturns(symbol: string) {
  // The ETF chart rebases GATRX at the conversion to GATR.
  if (symbol === 'GATR') {
    const chart = await getCachedEtfChart(symbol, '1y')
    if (chart.range !== '1y') return null
    return dailyReturns({ symbol, timestamps: chart.timestamps, prices: chart.values })
  }
  // Use the same cached adjusted closes as the ETF chart, without portfolio proxies.
  const series = await fetchDailySeries(symbol, '1y').catch(() => null)
  return series ? dailyReturns(series) : null
}

/**
 * Resolves tag-similar peers, applies the same monthly efficiency patch path as the host page.
 */
export async function loadSimilarEtfRows(
  slug: string,
  listing: EtfSimilarityUniverse
): Promise<SimilarEtfRow[]> {
  const registry = registryForUniverse(listing)
  const peerSlugs = similarEtfSlugsFor(slug, listing, Object.keys(registry))
  if (peerSlugs.length === 0) return []

  const primary = registry[slug]
  if (!primary) return []
  const primaryReturns = loadDailyReturns(primary.yahooSymbol)
  const rows = await Promise.all(
    peerSlugs.map(async (s) => {
      const raw = registry[s]
      if (!raw) return null
      const [patch, subject, peer] = await Promise.all([
        getCachedMonthlyEfficiencyPatchForSlug(s, listing).catch(() => null),
        primaryReturns,
        loadDailyReturns(raw.yahooSymbol),
      ])
      const merged = mergeDynamicEtfEfficiencyWithPatch(raw, s, listing, patch)
      return {
        slug: s,
        ticker: merged.displayTicker.split('/')[0]!.trim(),
        name: merged.h1Title,
        displayScore: selectSimilarityDisplayGrade(merged.efficiency),
        correlation1y: subject && peer ? dailyReturnCorrelation(subject, peer) : null,
        mer: merged.mer,
        aum: merged.aum,
      } satisfies SimilarEtfRow
    })
  )
  return rows
    .filter((r): r is SimilarEtfRow => r != null)
    .sort((a, b) => (b.correlation1y ?? -2) - (a.correlation1y ?? -2))
}
