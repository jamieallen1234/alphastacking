import { cache } from 'react'
import { getCachedEtfChart } from '@/lib/getCachedEtfChart'
import { getPresetById, weightedBeta, type PresetHolding, type RatedHolding } from '@/lib/presets'

/** Use the exact two-decimal value shown on the listing, regardless of the site's edition. */
export const getListingBeta = cache(async (symbol: string): Promise<number | null> => {
  return (await getCachedEtfChart(symbol)).beta1y
})

export async function loadRatedHoldings(holdings: PresetHolding[]): Promise<RatedHolding[]> {
  return Promise.all(holdings.map(async holding => ({
    ...holding,
    beta: await getListingBeta(holding.ticker),
  })))
}

export const loadPresetBeta = cache(async (presetId: string) => {
  const preset = getPresetById(presetId)
  return preset ? weightedBeta(await loadRatedHoldings(preset.holdings)) : null
})
