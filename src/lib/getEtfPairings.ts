import { unstable_cache } from 'next/cache'
import { CAD_SPY_PROXY_SYMBOL, expressListingPricesInCad, USDCAD_YAHOO_SYMBOL } from '@/lib/cadUsdConversion'
import { dailyReturns, dailyReturnStats } from '@/lib/etfDailyReturns'
import { etfDisplayName } from '@/lib/etfPageFormat'
import { rankEtfPairings, type PairingFund } from '@/lib/etfPairings'
import { getEtfComparisonPrices } from '@/lib/getCachedEtfChart'
import { getCachedPortfolioBuilderOptionsCa, getCachedPortfolioBuilderOptionsUs } from '@/lib/portfolioBuilderEtfOptions'
import type { SiteRegion } from '@/lib/siteRegion'
import { fetchDailySeries } from '@/lib/yahooFinance'

async function buildPairings(edition: SiteRegion) {
  const isCa = edition === 'ca'
  const [options, benchmark, fx] = await Promise.all([
    isCa ? getCachedPortfolioBuilderOptionsCa() : getCachedPortfolioBuilderOptionsUs(),
    fetchDailySeries(isCa ? CAD_SPY_PROXY_SYMBOL : 'SPY', '1y'),
    isCa ? fetchDailySeries(USDCAD_YAHOO_SYMBOL, '1y') : null,
  ])
  if (!benchmark || (isCa && !fx)) return {}
  const marketReturns = dailyReturns(benchmark)
  const funds: PairingFund[] = []
  await Promise.all(options.map(async option => {
    const { symbol, slug, universe, displayTicker, stackedGrade, capitalGrade, alphaGrade } = option
    if (symbol === 'VIRT' || symbol === 'HPR.TO') return
    const prices = await getEtfComparisonPrices(symbol)
    if (!prices) return

    // All betas in a pairing need the same currency and benchmark.
    const returns = dailyReturns(fx ? expressListingPricesInCad(symbol, prices, fx) : prices)
    const beta = dailyReturnStats(returns, marketReturns)?.beta
    if (beta == null) return
    funds.push({
      symbol,
      slug,
      universe,
      name: etfDisplayName(option.title),
      ticker: universe === 'ca' ? symbol.replace('-', '.') : displayTicker.split('/')[0]!.trim(),
      grade: stackedGrade ?? capitalGrade ?? alphaGrade,
      beta,
      returns,
    })
  }))
  return Object.fromEntries(funds.map(fund => [fund.symbol, rankEtfPairings(fund, funds)]))
}

const getCachedPairings = unstable_cache(buildPairings, ['etf-pairings-v4'], { revalidate: 86400 })

// Share a single catalog calculation across concurrent ETF page renders.
const pending = new Map<SiteRegion, ReturnType<typeof getCachedPairings>>()

export function getEtfPairings(edition: SiteRegion) {
  const existing = pending.get(edition)
  if (existing) return existing
  const request = getCachedPairings(edition).finally(() => pending.delete(edition))
  pending.set(edition, request)
  return request
}
