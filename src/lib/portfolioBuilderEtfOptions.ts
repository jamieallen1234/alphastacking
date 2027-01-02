import { asEtfGrade, type EtfEfficiencyGrade } from '@/lib/etfEfficiencyGrade'
import { unstable_cache } from 'next/cache'
import { CA_ETF_DYNAMIC_REGISTRY, US_ETF_DYNAMIC_REGISTRY } from '@/lib/etfDynamicRegistry'
import { netListedEquityPctForTicker } from '@/lib/exposureSummary'
import {
  ETF_STACK_EXPOSURE_BY_SLUG,
  stackExposureLineAvailability,
  stackMappedHasPreciousMetalSleeve,
} from '@/lib/etfStackExposureBySlug'
import { mergeDynamicEtfEfficiencyWithPatch } from '@/lib/etfDynamicEfficiencyBySlug'
import { getCachedMonthlyEfficiencyPatchForSlug } from '@/lib/getCachedMonthlyEtfEfficiencyGrades'
export type PortfolioBuilderEfficiencyGrade = EtfEfficiencyGrade

const LETF_SYMBOLS = new Set([
  'SSO',
  'UPRO',
  'QLD',
  'TQQQ',
  'WX',
  'HEQL.TO',
  'USSL.TO',
  'QQQL.TO',
])

/**
 * Funds used in portfolio comparisons that do not yet have an on-site ETF research page.
 * Keeping these options here makes model-portfolio prefill links fully editable in the builder
 * without inventing a full ETF profile before its research write-up is ready.
 */
const PORTFOLIO_SUPPLEMENTAL_OPTIONS = [
  {
    universe: 'us',
    slug: 'gld',
    symbol: 'GLD',
    displayTicker: 'GLD',
    title: 'SPDR Gold Shares',
    category: 'Gold',
    capitalEligible: false,
    alphaEligible: true,
  },
  {
    universe: 'us',
    slug: 'uup',
    symbol: 'UUP',
    displayTicker: 'UUP',
    title: 'Invesco DB US Dollar Index Bullish Fund',
    category: 'Currency',
    capitalEligible: false,
    alphaEligible: true,
  },
  {
    universe: 'us',
    slug: 'enfr',
    symbol: 'ENFR',
    displayTicker: 'ENFR',
    title: 'Alerian Energy Infrastructure ETF',
    category: 'Energy',
    capitalEligible: true,
    alphaEligible: false,
  },
  {
    universe: 'us',
    slug: 'dfiv',
    symbol: 'DFIV',
    displayTicker: 'DFIV',
    title: 'Dimensional International Value ETF',
    category: 'International value',
    capitalEligible: true,
    alphaEligible: false,
  },
  {
    universe: 'us',
    slug: 'bno',
    symbol: 'BNO',
    displayTicker: 'BNO',
    title: 'United States Brent Oil Fund',
    category: 'Energy',
    capitalEligible: false,
    alphaEligible: true,
  },
  {
    universe: 'us',
    slug: 'xle',
    symbol: 'XLE',
    displayTicker: 'XLE',
    title: 'Energy Select Sector SPDR ETF',
    category: 'Energy',
    capitalEligible: true,
    alphaEligible: false,
  },
  {
    universe: 'ca',
    slug: 'zxle',
    symbol: 'ZXLE.TO',
    displayTicker: 'ZXLE.TO',
    title: 'BMO SPDR Energy Select Sector Index ETF',
    category: 'Energy',
    capitalEligible: true,
    alphaEligible: false,
  },
  {
    universe: 'ca',
    slug: 'hpr-preferred-share',
    symbol: 'HPR.TO',
    displayTicker: 'HPR',
    title: 'Horizons Active Preferred Share ETF',
    category: 'Fixed income',
    capitalEligible: false,
    alphaEligible: true,
  },
] as const

function builderCategoryFor(def: { yahooSymbol: string; badge: string }): string {
  if (LETF_SYMBOLS.has(def.yahooSymbol.toUpperCase())) return 'LETF'
  if (def.badge.startsWith('Return Stacked')) return 'Return Stacked'
  return def.badge
}

function builderHasCryptoExposure(slug: string, hubCategoryId: string): boolean {
  if (hubCategoryId === 'crypto') return true
  const m = ETF_STACK_EXPOSURE_BY_SLUG[slug]
  return Boolean(m?.components.some((c) => c.assetClass === 'crypto'))
}

function builderHasPreciousMetalsExposure(slug: string): boolean {
  return stackMappedHasPreciousMetalSleeve(slug)
}

export type PortfolioBuilderEtfOption = {
  slug: string
  universe: 'us' | 'ca'
  symbol: string
  displayTicker: string
  title: string
  category: string
  /** ETF page shows a Capital efficiency row (include N/A / pending compute). */
  capitalEligible: boolean
  /** ETF page shows an Alpha efficiency row. */
  alphaEligible: boolean
  /** ETF page shows a blended Stacked efficiency row (equity + alpha sleeves). */
  stackedEligible: boolean
  /** Letter grade when computed; null if line exists but grade is N/A or missing. */
  capitalGrade: PortfolioBuilderEfficiencyGrade | null
  alphaGrade: PortfolioBuilderEfficiencyGrade | null
  stackedGrade: PortfolioBuilderEfficiencyGrade | null
  /** Beta shown on the ETF page. */
  beta: number | null
  /** Net listed equity notional (long − short) for long/short sleeves; null if unknown. */
  netEquityPct: number | null
  /** Crypto sleeve or crypto hub — used to surface mixed funds in the Crypto category filter. */
  hasCryptoExposure: boolean
  /** Gold/silver sleeve per stack map — Precious metals category (alpha / all efficiency). */
  hasPreciousMetalsExposure: boolean
}

async function buildOptionsForUniverse(universe: 'us' | 'ca'): Promise<PortfolioBuilderEtfOption[]> {
  const registry = universe === 'us' ? US_ETF_DYNAMIC_REGISTRY : CA_ETF_DYNAMIC_REGISTRY
  const rows = await Promise.all(
    Object.entries(registry).map(async ([slug, def]) => {
      const patch = await getCachedMonthlyEfficiencyPatchForSlug(slug, universe).catch(() => null)
      const merged = mergeDynamicEtfEfficiencyWithPatch(def, slug, universe, patch)
      const stackLines = stackExposureLineAvailability(slug)
      const allowAlphaByCategory = def.hubCategoryId === 'global-macro'
      const stackedEligible = merged.efficiency?.stacked != null
      const capitalEligible =
        !stackedEligible && merged.efficiency?.capital != null && (!stackLines || stackLines.hasEquitySleeve)
      const alphaEligible =
        !stackedEligible &&
        merged.efficiency?.alpha != null &&
        (allowAlphaByCategory || !stackLines || stackLines.hasNonEquitySleeve)
      const capitalGrade = asEtfGrade(merged.efficiency?.capital?.grade)
      const alphaGrade = asEtfGrade(merged.efficiency?.alpha?.grade)
      const stackedGrade = asEtfGrade(merged.efficiency?.stacked?.grade)
      const netEquityPct = netListedEquityPctForTicker(def.yahooSymbol)
      const hasCryptoExposure = builderHasCryptoExposure(slug, def.hubCategoryId)
      const hasPreciousMetalsExposure = builderHasPreciousMetalsExposure(slug)
      return {
        slug,
        universe,
        symbol: def.yahooSymbol,
        displayTicker: def.displayTicker,
        title: def.h1Title,
        category: stackedEligible ? 'Stacked' : builderCategoryFor(def),
        capitalEligible,
        alphaEligible,
        stackedEligible,
        capitalGrade,
        alphaGrade,
        stackedGrade,
        beta: null,
        netEquityPct,
        hasCryptoExposure,
        hasPreciousMetalsExposure,
      } satisfies PortfolioBuilderEtfOption
    })
  )
  const supplementalRows = PORTFOLIO_SUPPLEMENTAL_OPTIONS.filter(def => def.universe === universe).map(def => ({
    ...def,
    stackedEligible: false,
    capitalGrade: null,
    alphaGrade: null,
    stackedGrade: null,
    beta: null,
    netEquityPct: netListedEquityPctForTicker(def.symbol),
    hasCryptoExposure: false,
    hasPreciousMetalsExposure: def.symbol === 'GLD',
  } satisfies PortfolioBuilderEtfOption))

  return [...rows, ...supplementalRows].sort((a, b) => a.displayTicker.localeCompare(b.displayTicker))
}

const DAY = 86400

export const getCachedPortfolioBuilderOptionsUs = unstable_cache(
  async () => buildOptionsForUniverse('us'),
  ['portfolio-builder-options-v27', 'us'],
  { revalidate: DAY }
)

export const getCachedPortfolioBuilderOptionsCa = unstable_cache(
  async () => {
    const [ca, us] = await Promise.all([
      buildOptionsForUniverse('ca'),
      buildOptionsForUniverse('us'),
    ])
    return [...ca, ...us].sort((a, b) => a.displayTicker.localeCompare(b.displayTicker))
  },
  ['portfolio-builder-options-v32', 'ca'],
  { revalidate: DAY }
)
