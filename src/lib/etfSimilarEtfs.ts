import { CA_ETF_DYNAMIC_REGISTRY, US_ETF_DYNAMIC_REGISTRY } from '@/lib/etfDynamicRegistry'
import type { EtfDynamicDef } from '@/lib/etfDynamicRegistryTypes'
import { mergeDynamicEtfEfficiencyWithPatch } from '@/lib/etfDynamicEfficiencyBySlug'
import { getCachedMonthlyEfficiencyPatchForSlug } from '@/lib/getCachedMonthlyEtfEfficiencyGrades'
import { getEtfComparisonPrices } from '@/lib/getCachedEtfChart'
import { similarEtfSlugsFor, type EtfSimilarityUniverse } from '@/lib/etfSimilarityTags'
import { matchedReturnStats, comparisonCloses } from '@/lib/etfDailyReturns'
import { etfListingTicker } from '@/lib/etfPageFormat'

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
  const shortTicker = etfListingTicker(def.yahooSymbol, def.displayTicker)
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

async function loadComparisonCloses(symbol: string) {
  const series = await getEtfComparisonPrices(symbol)
  return series ? comparisonCloses(series) : null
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
  const primaryReturns = loadComparisonCloses(primary.yahooSymbol)
  const rows = await Promise.all(
    peerSlugs.map(async (s) => {
      const raw = registry[s]
      if (!raw) return null
      const [patch, subject, peer] = await Promise.all([
        getCachedMonthlyEfficiencyPatchForSlug(s, listing).catch(() => null),
        primaryReturns,
        loadComparisonCloses(raw.yahooSymbol),
      ])
      const merged = mergeDynamicEtfEfficiencyWithPatch(raw, s, listing, patch)
      return {
        slug: s,
        ticker: etfListingTicker(merged.yahooSymbol, merged.displayTicker),
        name: merged.h1Title,
        displayScore: selectSimilarityDisplayGrade(merged.efficiency),
        correlation1y: subject && peer ? matchedReturnStats(subject, peer)?.correlation ?? null : null,
        mer: merged.mer,
        aum: merged.aum,
      } satisfies SimilarEtfRow
    })
  )
  return rows
    .filter((r): r is SimilarEtfRow => r != null)
    .sort((a, b) => (b.correlation1y ?? -2) - (a.correlation1y ?? -2))
}
