import { getListingBeta } from '@/lib/getListingBeta'
import { unstable_cache } from 'next/cache'
import { expressListingPricesInCad, USDCAD_YAHOO_SYMBOL } from '@/lib/cadUsdConversion'
import { comparisonCloses } from '@/lib/etfDailyReturns'
import { etfDisplayName, etfListingTicker } from '@/lib/etfPageFormat'
import { rankEtfPairings, type PairingFund } from '@/lib/etfPairings'
import { getEtfComparisonPrices } from '@/lib/getCachedEtfChart'
import { getCachedPortfolioBuilderOptionsCa, getCachedPortfolioBuilderOptionsUs } from '@/lib/portfolioBuilderEtfOptions'
import type { SiteRegion } from '@/lib/siteRegion'
import { fetchDailySeries } from '@/lib/yahooFinance'

async function buildPairings(edition: SiteRegion, betas: Record<string, number>) {
  const isCa = edition === 'ca'
  const [options, fx] = await Promise.all([
    isCa ? getCachedPortfolioBuilderOptionsCa() : getCachedPortfolioBuilderOptionsUs(),
    isCa ? fetchDailySeries(USDCAD_YAHOO_SYMBOL, '1y').catch(() => null) : null,
  ])
  const funds: PairingFund[] = []
  await Promise.all(options.map(async option => {
    const { symbol, slug, universe, displayTicker, stackedGrade, capitalGrade, alphaGrade } = option
    const beta = betas[symbol]
    if (beta == null) return
    if (symbol === 'VIRT' || symbol === 'HPR.TO' || symbol === 'XLE' || symbol === 'ZXLE.TO' || symbol === 'DFIV' ||
      symbol === 'BNO' || symbol === 'UUP' || symbol === 'ENFR' || symbol === 'GLD' || (isCa && !fx)) return
    const prices = await getEtfComparisonPrices(symbol)
    if (!prices) return

    // Correlation uses the portfolio currency. Beta always comes from the ETF page.
    const closes = comparisonCloses(fx ? expressListingPricesInCad(symbol, prices, fx) : prices)
    funds.push({
      symbol,
      slug,
      universe,
      name: etfDisplayName(option.title),
      ticker: etfListingTicker(symbol, displayTicker),
      grade: stackedGrade ?? capitalGrade ?? alphaGrade,
      beta,
      closes,
    })
  }))
  const pairings = Object.fromEntries(funds.map(fund => [
    fund.symbol,
    { beta: fund.beta, partners: rankEtfPairings(fund, funds) },
  ]))
  return pairings
}

// A change to any displayed beta invalidates the ranking in either edition.
const cachedPairings = unstable_cache(buildPairings, ['etf-pairings-v10-listing-beta'], { revalidate: 86400 })

async function loadPairings(edition: SiteRegion) {
  const options = await (edition === 'ca' ? getCachedPortfolioBuilderOptionsCa() : getCachedPortfolioBuilderOptionsUs())
  const entries = await Promise.all(options.map(async ({ symbol }) => [symbol, await getListingBeta(symbol)] as const))
  const betas = Object.fromEntries(entries.filter((entry): entry is readonly [string, number] => entry[1] != null))
  const pairings = await cachedPairings(edition, betas)
  return { betas, pairings }
}

// Share a single catalog calculation across concurrent ETF page renders.
const pending = new Map<SiteRegion, ReturnType<typeof loadPairings>>()

export function getEtfPairings(edition: SiteRegion) {
  const existing = pending.get(edition)
  if (existing) return existing
  const request = loadPairings(edition).finally(() => pending.delete(edition))
  pending.set(edition, request)
  return request
}
