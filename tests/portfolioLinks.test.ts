import assert from 'node:assert/strict'
import test from 'node:test'
import { getStrategyGuideForEtf } from '@/lib/etfStrategyGuide'
import { getPortfolioProxyEtfNav } from '@/lib/portfolioProxyEtfNav'
import { caFourAlphaQuadrantsHoldings, PRESET_DEFINITIONS, usFourAlphaQuadrantsHoldings } from '@/lib/presets'
import { pieConfigForPreset } from '@/lib/strategyPies'

test('Both 60/40 Alpha Stack charts show the equity and alpha targets', () => {
  for (const region of ['us', 'ca']) {
    const preset = PRESET_DEFINITIONS.find(p => p.id.startsWith(`${region}-sixty-forty-`))
    assert.ok(preset)
    const { slices } = pieConfigForPreset(`${region}-sixty-forty`, preset.holdings)
    assert.deepEqual(slices.map(s => [s.label, s.weightPct]), [['Equity', 60], ['Alpha', 40]])
  }
})

test('Canadian Alpha Quadrants splits SSO and keeps Nasdaq exposure with premia', () => {
  const holdings = caFourAlphaQuadrantsHoldings
  const { slices } = pieConfigForPreset('ca-four-alpha-quadrants', holdings)
  assert.equal(holdings.filter(h => h.ticker === 'SSO').length, 1)
  assert.deepEqual(slices.map(slice => slice.weightPct), [25, 25, 25, 25])
  const byLabel = new Map(slices.map(slice => [slice.label, slice]))
  assert.match(byLabel.get('Long/short')!.growthComponent!, /SSO/)
  assert.match(byLabel.get('Managed futures')!.growthComponent!, /SSO/)
  assert.match(byLabel.get('Managed futures')!.alpha!, /ASGM/)
  assert.match(byLabel.get('Premia/carry')!.growthComponent!, /TQQQ/)
  assert.match(byLabel.get('Premia/carry')!.alpha!, /ILS/)
})

test('U.S. Alpha Quadrants splits SSO and counts RNIN in the factor sleeve', () => {
  const holdings = usFourAlphaQuadrantsHoldings
  const { slices } = pieConfigForPreset('four-alpha-quadrants', holdings)
  assert.deepEqual(holdings.filter(h => h.weightPct % 5 !== 0).map(h => h.ticker).sort(), ['RNIN', 'VFLO'])
  assert.equal(holdings.find(h => h.ticker === 'RNIN')?.weightPct, 7.5)
  assert.equal(holdings.find(h => h.ticker === 'VFLO')?.weightPct, 7.5)
  assert.deepEqual(slices.map(slice => slice.weightPct), [25, 25, 25, 25])
  const byLabel = new Map(slices.map(slice => [slice.label, slice]))
  assert.match(byLabel.get('Factor')!.alpha!, /RNIN/)
  assert.match(byLabel.get('Managed futures')!.alpha!, /ASGM/)
  assert.match(byLabel.get('Long/short')!.growthComponent!, /SSO/)
  assert.match(byLabel.get('Managed futures')!.growthComponent!, /SSO/)
  assert.match(byLabel.get('Premia/carry')!.growthComponent!, /TQQQ/)
})

test('RSSY links to the risk-premia guide, not the managed-futures guide', () => {
  assert.deepEqual(getStrategyGuideForEtf('rssy', 'return-stacked-ge-2x'), {
    slug: 'risk-premia',
    label: 'risk premia',
  })
})

test('Canadian portfolio holdings resolve to regional ETF pages or an official product page', () => {
  const canadianTickers = new Set(
    PRESET_DEFINITIONS.filter((preset) => preset.region === 'ca').flatMap((preset) =>
      preset.holdings.map((holding) => holding.ticker)
    )
  )

  assert.ok(canadianTickers.size > 0)
  for (const ticker of canadianTickers) {
    const nav = getPortfolioProxyEtfNav(ticker, '/ca/us-etfs')
    assert.ok(nav, `${ticker} should resolve to an ETF page or official product page`)
    if (nav.external) {
      assert.match(nav.href, /^https:\/\//, `${ticker} should use a valid official URL`)
    } else {
      assert.match(nav.href, /^\/ca\//, `${ticker} should remain in the Canadian site shell`)
    }
  }
})

test('US-listed portfolio holdings use the Canadian US-ETF route', () => {
  assert.deepEqual(getPortfolioProxyEtfNav('RSSY', '/ca/us-etfs'), {
    href: '/ca/us-etfs/rssy',
    external: false,
  })
  assert.deepEqual(getPortfolioProxyEtfNav('SSO', '/ca/us-etfs'), {
    href: '/ca/us-etfs/sso',
    external: false,
  })
})

test('the current QQU and former HQU tickers route to the same Canadian ETF page', () => {
  const page = { href: '/ca/etfs/hqu', external: false }
  assert.deepEqual(getPortfolioProxyEtfNav('QQU.TO', '/ca/us-etfs'), page)
  assert.deepEqual(getPortfolioProxyEtfNav('HQU.TO', '/ca/us-etfs'), page)
})
