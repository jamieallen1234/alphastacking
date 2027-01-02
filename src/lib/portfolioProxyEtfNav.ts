import { CA_ETF_DYNAMIC_REGISTRY, US_ETF_DYNAMIC_REGISTRY } from '@/lib/etfDynamicRegistry'

/** US ETF hub root (main site vs Canadian edition shell). */
export type PortfolioUsEtfHubBase = '/us-etfs' | '/ca/us-etfs'

/**
 * Issuer / sponsor product pages for proxies that do not have an on-site write-up.
 * Keys must match Yahoo-style tickers used in charts (uppercase).
 */
const OFFICIAL_ETF_HOME: Record<string, string> = {
  DFJ: 'https://www.wisdomtree.com/us/products/equity/dfj',
  GLD: 'https://www.spdrgoldshares.com/usa/',
  DFIV: 'https://www.dimensional.com/us-en/funds/dfiv/',
  BNO: 'https://www.uscfinvestments.com/bno',
  UUP: 'https://www.invesco.com/us/en/financial-products/etfs/invesco-db-us-dollar-index-bullish-fund.html',
  ENFR: 'https://www.alpsfunds.com/exchange-traded-funds/enfr',
  SPY: 'https://www.ssga.com/us/en/intermediary/etfs/funds/spdr-sp-500-etf-trust-spy',
  XLE: 'https://www.ssga.com/us/en/intermediary/etfs/state-street-energy-select-sector-spdr-etf-xle',
  EFA: 'https://www.ishares.com/us/products/239516/ishares-msci-eafe-etf',
  SPDW: 'https://www.ssga.com/us/en/intermediary/etfs/funds/spdr-portfolio-developed-world-ex-us-etf-spdw',
  QQQ: 'https://www.invesco.com/us/financial-products/etfs/product-detail?audienceType=Individual&ticker=QQQ',
  'VFV.TO': 'https://www.vanguard.ca/en/product/etf/series/vanguard-sp-500-index-etf',
  'XSP.TO': 'https://www.blackrock.com/ca/investors/en/products/239727/ishares-sp-500-index-etf-cadhedged-fund',
  'XIU.TO': 'https://www.ishares.com/ca/products/239832/ishares-sptsx-60-index-etf',
  'TEC.TO': 'https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7113',
  'HEQT.TO': 'https://www.globalx.ca/product/heqt',
  'HPR.TO': 'https://www.globalx.ca/product/hpr',
  'ZXLE.TO': 'https://df.bmogam.com/assets/static/etf-profiles-pdfs/BMO-SPDR-Energy-Select-Sector-Index-ETF-Factsheet-ZXLE.pdf',
  CBYYX: 'https://www.sec.gov/Archives/edgar/data/2042316/000119312526082581/f44286d1.htm',
  GATRX: 'https://www.sec.gov/Archives/edgar/data/864230/000158064226006009/gatorcaplongshort497.htm',
}

/** Former BetaPro tickers mapped to their current TSX symbols. */
const TICKER_ALIASES: Readonly<Record<string, string>> = {
  'HQU.TO': 'QQU.TO',
  'HSU.TO': 'SPXU.TO',
}

function slugFromUsRegistry(tickerUpper: string): string | null {
  for (const [slug, def] of Object.entries(US_ETF_DYNAMIC_REGISTRY)) {
    if (def.yahooSymbol.toUpperCase() === tickerUpper) return slug
  }
  return null
}

function slugFromCaRegistry(tickerUpper: string): string | null {
  for (const [slug, def] of Object.entries(CA_ETF_DYNAMIC_REGISTRY)) {
    if (def.yahooSymbol.toUpperCase() === tickerUpper) return slug
  }
  return null
}

/**
 * On-site ETF review when available; otherwise the official fund product URL.
 */
export function getPortfolioProxyEtfNav(
  ticker: string,
  hubBaseUs: PortfolioUsEtfHubBase
): { href: string; external: boolean } | null {
  const requestedTicker = ticker.trim().toUpperCase()
  const t = TICKER_ALIASES[requestedTicker] ?? requestedTicker

  const usSlug = slugFromUsRegistry(t)
  if (usSlug) return { href: `${hubBaseUs}/${usSlug}`, external: false }

  const caSlug = slugFromCaRegistry(t)
  if (caSlug) return { href: `/ca/etfs/${caSlug}`, external: false }

  const official = OFFICIAL_ETF_HOME[t]
  if (official) return { href: official, external: true }

  return null
}
