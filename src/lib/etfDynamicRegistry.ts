/**
 * On-site ETF write-ups for all US and CA hub tickers.
 * Body copy for select ETFs is imported from `etfFeaturedRegistryBodies.ts`.
 */

import * as fb from '@/lib/etfFeaturedRegistryBodies'
import {
  alphaEfficiencyStackedTooltip,
  alphaEfficiencyUnstackedTooltip,
  capitalEfficiencyTooltip,
  insufficientHistoryTooltip,
} from '@/lib/etfEfficiencyTooltipFraming'
import { HFGM_ASGM_SYNTHETIC_ANNUAL_DRAG } from '@/lib/syntheticChartConstants'

const NTSD_CAPITAL_SLEEVE_P2 =
  'NTSD targets a capital-efficient blend of U.S. large-cap equity with additional developed international equity notional via futures and related instruments. It’s a 90/60-style equity stack, not an uncorrelated managed-futures alpha sleeve.'

import type {
  EtfDynamicDef,
  EtfDynamicEfficiencyDef,
  EtfDynamicEfficiencyLineDef,
} from '@/lib/etfDynamicRegistryTypes'

export type {
  EtfDynamicDef,
  EtfDynamicEfficiencyDef,
  EtfDynamicEfficiencyLineDef,
} from '@/lib/etfDynamicRegistryTypes'

/** One or more pedigree paragraphs (shared disclaimers live in `EtfPageDisclaimers`). */
function ped(...main: string[]): string[] {
  return [...main]
}

function cryptoLede(ticker: string, thesis: string): string {
  return `${ticker} ${thesis}`
}

/** Shared caution paragraph appended to every Simplify Asset Management fund's pedigree. */
const SIMPLIFY_PEDIGREE_CAUTION =
  'Simplify has drawn criticism for fee layering: several of its ETFs hold other Simplify funds internally, adding acquired-fund fees on top of the headline expense ratio, and its 2025 SBIL launch (repackaging an internal cash-management function as a standalone fund) was called a "money grab" by ETF industry analysts. CTAP, once a straightforward S&amp;P 500 plus managed-futures stack, was quietly restructured to hold ~73% of its equity sleeve in Simplify\'s own SPUC covered-call fund, capping upside and adding a second layer of fees. Verify current holdings against the fund\'s official page before investing rather than relying on the launch-date strategy description.'

const HFGM_PROXY_NOTE_HTML = `Model portfolio charts on this site extend HFGM before its first listed session using 1.5× ASGM (Virtus AlphaSimplex Global Macro) daily total returns minus ~${(HFGM_ASGM_SYNTHETIC_ANNUAL_DRAG * 100).toFixed(1)}% annual drag as a proxy; the chart above is HFGM-only (Yahoo adjusted close).`

const TIDAL_RETURN_STACKED_PEDIGREE_PARAS = ped(
  `Return Stacked® ETFs package ReSolve / Newfound-style capital-efficiency research through Tidal’s ETF platform, with transparent notional sleeves rather than opaque alternatives wrappers.`,
  `The complex is smaller than mega-index issuers, but purpose-built around sleeve-level implementation and disclosure. Read holdings and shareholder reports because gross and net exposures can move with volatility targeting and futures conditions.`
)

const WISDOMTREE_PEDIGREE_PARAS = ped(
  `WisdomTree built its brand on fundamentally weighted and capital-efficient ETFs well before many copycat implementations. The same derivatives-and-collateral framework underpins its Efficient Core and related stacked sleeves.`,
  `WisdomTree has reported roughly $143B+ in global ETP and tokenized AUM (late-2025 disclosures), giving institutional futures and collateral infrastructure while still operating as a specialist versus the largest index houses.`
)

const PROSHARES_PEDIGREE_PARAS = ped(
  `ProShares is one of the category-defining sponsors in listed leveraged and inverse ETFs, with a long operating history in daily-reset index exposure and established derivatives execution infrastructure.`,
  `Its broader complex sits in the tens of billions of dollars of listed ETF assets in public league tables, which supports primary-market depth and secondary liquidity across both leveraged and strategic sleeves.`
)

export const US_ETF_DYNAMIC_REGISTRY: Record<string, EtfDynamicDef> = {
  begs: {
    yahooSymbol: 'BEGS',
    capitalBucketExposurePct: 75,
    alphaBucketExposurePct: 75,
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'BEGS — Rareview 2x Bull Cryptocurrency & Precious Metals ETF',
    displayTicker: 'BEGS',
    issuer: 'Rareview Capital',
    inception: 'Feb 7, 2025',
    addedToSite: '2026-04-17',
    structure: 'Leveraged crypto + precious-metals',
    mer: '0.99%',
    aum: '~$12M',
    pageTitle: 'BEGS ETF — Alpha Stacking',
    description: 'Rareview 2x Bull Cryptocurrency & Precious Metals ETF (BEGS): leveraged crypto + metals sleeve.',
    contentFormat: 'html',
    lede: cryptoLede(
      'BEGS',
      'targets leveraged long exposure to a blended cryptocurrency and precious-metals basket using derivatives and ETPs.'
    ),
    strategyParas: [
      'BEGS is a 2× long sleeve: futures, swaps, and ETPs stack crypto and precious-metals beta into one listed vehicle. Daily reset means path dependence diverges from simply holding spot coins or bullion.',
      'Collateral, exchange limits, and funding markets can gap versus NAV. The exact basket, rebalance rules, and risk factors are in Rareview’s prospectus.',
    ],
    pedigreeParas: ped(
      `Rareview Capital is an independent ETF issuer focused on thematic and digital-asset products. It sits outside the Big Three index oligopoly, so distribution and research coverage are thinner than mega-brand funds.`,
      `BEGS is small by AUM and trades leveraged exposure, so bid/ask spreads and premium/discount to NAV can swing harder than large plain-vanilla ETFs. Liquidity is part of the return profile.`,
    ),
    outperfParas: [
      'Outperforms when <strong>both assets trend with supportive volatility</strong>: gold catching a real-rate or stress bid while crypto retains speculative liquidity often produces the cleanest dual-beta tape for a leveraged long wrapper.',
      'Underperforms in sharp reversals, <strong>correlated selloffs</strong> across metals and tokens, or funding spikes that invert futures curves are the natural adversaries, favorable windows are trending, not chop-filled, environments where you can tolerate daily reset behavior.',
    ],
    officialUrl:
      'https://rareviewcapital.com/2x-bull-cryptocurrency-precious-metals-etf/',
    officialLabel: 'Rareview (BEGS)',
  },

  btgd: {
    yahooSymbol: 'BTGD',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'BTGD — STKd 100% Bitcoin & 100% Gold ETF',
    displayTicker: 'BTGD',
    issuer: 'Quantify Funds',
    inception: 'Oct 15, 2024',
    addedToSite: '2026-04-17',
    structure: 'Stacked bitcoin + gold futures',
    mer: '1.05%',
    aum: '~$45M',
    pageTitle: 'BTGD ETF — Alpha Stacking',
    description: 'STKd 100% Bitcoin & 100% Gold ETF (BTGD): stacked bitcoin and gold exposure.',
    contentFormat: 'html',
    lede: cryptoLede(
      'BTGD',
      'seeks simultaneous ~100% bitcoin and ~100% gold exposure via futures and ETPs in a capital-efficient structure.'
    ),
    strategyParas: [
      'Quantify’s “STKd” line is explicitly about stacking two sleeves per dollar invested—bitcoin futures/ETPs for digital scarcity beta and gold futures/ETPs for monetary-metal beta—so collateral, margin, and roll mechanics are the entire game versus holding physical coins and bars.',
      'When both legs trend together, compounding can feel exhilarating. When they diverge (risk-on crypto vs. risk-off gold), the fund rebalances risk budgets. CME and exchange limits can create execution gaps worth understanding.',
    ],
    pedigreeParas: ped(
      `Quantify Funds is a California-based issuer that has leaned into branded “stacked” ETPs rather than broad passive lineups. It is not a top-ten sponsor by AUM, so distribution and research coverage are thinner than mega-brand funds.`,
      `Several issuers now list stacked crypto and metals products with similar headlines. Before adding BTGD, compare fee stacks, collateral policy, and exact sleeve notionals so you are not accidentally doubling the same macro bet.`,
    ),
    outperfParas: [
      'Outperforms when bitcoin’s liquidity cycle and gold’s real-rate / FX sensitivity are <strong>both working</strong>, not necessarily in the same direction every day, but with clean trends that futures books can ride without constant whipsaw.',
      'Underperforms in <strong>sharp deleveraging</strong> that hits crypto funding while gold spikes on flight-to-quality, both can move fast, but correlation spikes can still stress dual-book margin; sizing should assume gap risk, not smooth Gaussian returns.',
    ],
    officialUrl: 'https://quantifyfunds.com/btgd',
    officialLabel: 'Quantify Funds (BTGD)',
  },

  ooqb: {
    yahooSymbol: 'OOQB',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'OOQB — One+One™ Nasdaq-100® and Bitcoin ETF',
    displayTicker: 'OOQB',
    issuer: 'Volatility Shares',
    inception: 'Feb 18, 2025',
    addedToSite: '2026-04-17',
    structure: 'Stacked Nasdaq-100 + bitcoin',
    mer: '0.85%',
    aum: '~$180M',
    pageTitle: 'OOQB ETF — Alpha Stacking',
    description: 'One+One Nasdaq-100 and Bitcoin ETF (OOQB).',
    contentFormat: 'html',
    lede: cryptoLede(
      'OOQB',
      'targets ~100% Nasdaq-100 exposure alongside ~100% bitcoin futures exposure in one listed wrapper.'
    ),
    strategyParas: [
      'Volatility Shares built its franchise engineering listed products around volatility and convexity; OOQB extends that toolkit to “One+One” stacking—Nasdaq-100 futures or swaps plus bitcoin futures so each dollar of NAV carries roughly a dollar of each risk factor before fees.',
      'Because both sleeves are high-beta, margin and exchange rules can force de-risking faster than a 60/40 fund. If one leg limits up or down while the other remains open, execution gaps can be meaningful.',
    ],
    pedigreeParas: ped(
      `Volatility Shares is best known for VIX-linked ETPs that broke new ground (and new risk education) for U.S. investors; the sponsor’s DNA is derivatives engineering, not plain-vanilla indexing—OOQB inherits that culture: tight operations desks, aggressive disclosure updates, and a user base that understands path risk.`,
      `Listed AUM across Volatility Shares is meaningful within structured ETPs but small compared to BlackRock or State Street. Expect episodic liquidity pockets around headline crypto moves rather than continuous tight spreads.`,
    ),
    outperfParas: [
      'Outperforms when both Nasdaq and bitcoin trend together, dispersion stays orderly, and <strong>funding markets behave</strong>.',
      'Underperforms when <strong>bitcoin funding blows out</strong> while Nasdaq gaps down: both legs correlate higher than expected, so each sleeve needs independent drivers to earn.',
    ],
    officialUrl:
      'https://www.sec.gov/Archives/edgar/data/1884021/000121390025015195/ea0230938-03_497k.htm',
    officialLabel: 'Volatility Shares — SEC summary prospectus (OOQB)',
  },

  oosb: {
    yahooSymbol: 'OOSB',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'OOSB — One+One™ S&P 500® and Bitcoin ETF',
    displayTicker: 'OOSB',
    issuer: 'Volatility Shares',
    inception: 'Feb 18, 2025',
    addedToSite: '2026-04-17',
    structure: 'Stacked S&P 500 + bitcoin',
    mer: '0.85%',
    aum: '~$95M',
    pageTitle: 'OOSB ETF — Alpha Stacking',
    description: 'One+One S&P 500 and Bitcoin ETF (OOSB).',
    contentFormat: 'html',
    lede: cryptoLede(
      'OOSB',
      'targets ~100% S&P 500 exposure alongside ~100% bitcoin futures in a single fund.'
    ),
    strategyParas: [
      'OOSB swaps broad U.S. large-cap beta for Nasdaq in OOQB’s recipe—same stacking idea, different equity factor: you inherit S&P sector breadth (financials, industrials, defensives) alongside bitcoin’s idiosyncratic path.',
      'Implementation still relies on futures/swap stacks; compare roll yields on S&P futures versus CME bitcoin contracts when contango/backwardation dominates P&L more than cash equity dividends.',
    ],
    pedigreeParas: ped(
      `Volatility Shares remains one of the few issuers repeatedly bringing “vol + crypto + equity stack” ideas to market quickly; regulators and exchanges treat these filings with scrutiny, so prospectus supplements are often the best real-time source for exposure caps.`,
      `Because OOQB and OOSB share sponsor DNA, stress-test them as siblings: if you own both, you may be doubling bitcoin risk while swapping Nasdaq for S&P—be explicit about the net macro bet.`,
    ),
    outperfParas: [
      'Outperforms when the S&P grinds higher on broad earnings while bitcoin captures a <strong>parallel liquidity bid</strong>: diversification shows up when correlations stay below one even as both rise.',
      'Underperforms when <strong>macro tightening hits every risk asset</strong> simultaneously: two high-beta sleeves in one wrapper, it needs orderly bull markets with functioning futures markets.',
    ],
    officialUrl:
      'https://www.sec.gov/Archives/edgar/data/1884021/000121390025015194/ea0230935-03_497k.htm',
    officialLabel: 'Volatility Shares — SEC summary prospectus (OOSB)',
  },

  rssx: {
    yahooSymbol: 'RSSX',
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'RSSX — Return Stacked U.S. Stocks & Gold/Bitcoin ETF',
    displayTicker: 'RSSX',
    issuer: 'Tidal / Return Stacked ETFs',
    inception: 'May 29, 2025',
    addedToSite: '2026-04-17',
    structure: 'Return-stacked US equity + gold/bitcoin',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.68%',
    aum: '~$55M',
    pageTitle: 'RSSX ETF — Alpha Stacking',
    description: 'Return Stacked U.S. Stocks & Gold/Bitcoin ETF (RSSX).',
    contentFormat: 'html',
    lede:
      'RSSX applies the Return Stacked® design: large-cap U.S. equity exposure layered with gold and bitcoin sleeves in one fund.',
    strategyParas: [
      'RSSX is the Return Stacked® line’s “equity + hard assets + digital scarcity” combination: a U.S. large-cap sleeve alongside gold and bitcoin exposure, with each implemented via futures, trusts, or swaps depending on the sleeve.',
      'Gold and bitcoin can respond oppositely to real rates, so the fund can behave like a barbell. Liquidity crises tend to correlate everything together.',
    ],
    pedigreeParas: TIDAL_RETURN_STACKED_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when U.S. equities deliver carry while gold hedges real-rate shocks and bitcoin captures speculative liquidity: three sleeves, <strong>three different macro channels</strong>.',
      'Underperforms when every asset class moves in <strong>lockstep</strong> down: stacking does not erase beta.',
    ],
    officialUrl:
      'https://www.returnstackedetfs.com/rssx-return-stacked-us-stocks-gold-bitcoin/',
    officialLabel: 'Return Stacked ETFs (RSSX)',
  },

  spbc: {
    yahooSymbol: 'SPBC',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 10,
    hubCategoryId: 'crypto',
    badge: 'Return Stacked - Crypto',
    h1Title: 'SPBC — Simplify US Equity PLUS Bitcoin Strategy ETF',
    displayTicker: 'SPBC',
    issuer: 'Simplify Asset Management',
    inception: 'May 24, 2021',
    addedToSite: '2026-05-23',
    structure: 'S&P 500 + ~10% spot bitcoin overlay',
    mer: '0.54%',
    aum: '~$45M',
    pageTitle: 'SPBC ETF — Alpha Stacking',
    description: 'Simplify US Equity PLUS Bitcoin Strategy ETF (SPBC): 100% S&P 500 with a ~10% spot bitcoin overlay.',
    contentFormat: 'html',
    lede: cryptoLede(
      'SPBC',
      'holds <strong>100% S&P 500 equity</strong> exposure alongside a targeted <strong>~10% spot bitcoin allocation</strong> via exchange-traded products, offering a measured way to add bitcoin to a core equity position.'
    ),
    strategyParas: [
      'Unlike full one-plus-one stacked designs that place a complete second sleeve on every invested dollar, SPBC is deliberately measured: IVV (iShares Core S&P 500) anchors the equity book while S&P 500 E-mini futures supplement to hold 100% notional, and spot bitcoin ETPs (currently VanEck HODL) target 10% of NAV with quarterly rebalancing and a hard 25% cap. Gross notional runs roughly 110%, not 200%.',
      'Simplify avoids bitcoin futures entirely, using only spot ETPs. That choice sidesteps roll costs and contango friction common in futures-based wrappers but means the bitcoin exposure is fully price-linked. Investors should size the 10% sleeve as a convexity addition, not a hedge: in a sharp crypto selloff it clips 3-5 percentage points of NAV regardless of equity direction.',
    ],
    pedigreeParas: ped(
      `Simplify Asset Management was co-founded in 2020 by Paul Kim (CEO) and David Berns, PhD (CIO), with Michael Green (Managing Director and Chief Strategist) also serving as a portfolio manager for SPBC. The firm built its reputation on options-enhanced and convexity-aware ETF structures before expanding into stacked and bitcoin-overlay products; it manages approximately $6.1B in ETF assets across its complex.`,
      `Berns holds a PhD in physics from MIT with a background in quantum computation; Green is widely followed for macro and market-structure research. The team's orientation is toward engineering exposures precisely rather than replicating index conventions: SPBC's quarterly rebalance cadence and explicit bitcoin cap reflect that design-first philosophy.`,
      SIMPLIFY_PEDIGREE_CAUTION,
    ),
    outperfParas: [
      'Outperforms when U.S. large-cap equities trend higher and bitcoin captures an independent <strong>digital-scarcity bid</strong>: the 10% sleeve adds meaningful convexity to the upside without proportionally increasing drawdown drag because the notional is modest.',
      'Underperforms when bitcoin sells off hard while equities are flat or moderately positive; the 10% sleeve is large enough to impose real NAV drag (3-5 percentage points in a severe crypto drawdown) with no offsetting diversification if the equity sleeve is only generating <strong>muted returns on the weaker leg</strong>.',
    ],
    officialUrl: 'https://www.simplify.us/etfs/spbc-simplify-us-equity-plus-bitcoin-strategy-etf',
    officialLabel: 'Simplify Asset Management (SPBC)',
  },

  rsbt: {
    yahooSymbol: 'RSBT',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'RSBT — Return Stacked Bonds & Managed Futures ETF',
    displayTicker: 'RSBT',
    issuer: 'Tidal / Return Stacked ETFs',
    inception: 'Feb 7, 2023',
    addedToSite: '2026-05-20',
    structure: 'Return-stacked US bonds + managed futures',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '1.02%',
    aum: '~$126M',
    pageTitle: 'RSBT ETF — Alpha Stacking',
    description: 'Return Stacked Bonds & Managed Futures ETF (RSBT): 100% broad U.S. bond exposure stacked with 100% systematic managed futures.',
    contentFormat: 'html',
    lede:
      'RSBT targets roughly dollar-for-dollar broad U.S. bond exposure alongside a systematic managed-futures sleeve, return stacking for fixed-income allocators who want trend exposure without selling bonds.',
    strategyParas: [
      'For each dollar invested, RSBT holds roughly one dollar of broad U.S. bond exposure targeting the Bloomberg U.S. Aggregate Bond Index (implemented via SPAB, Treasuries, or Treasury futures) and one dollar of systematic managed-futures exposure. The futures sleeve uses a blended approach: 30% top-down regression against leading CTA funds, 70% bottom-up time-series momentum, price-versus-moving-average, and breakout signals across equities, bonds, commodities, and currencies.',
      'The bond sleeve provides duration and credit carry; the futures overlay trend-follows independently. When rates move directionally or macro themes persist, both sleeves can contribute. In choppy, mean-reverting markets the futures drag adds to the carry cost of running leveraged exposures, and investors should review the prospectus for details on swap counterparty risk and gross notional limits.',
    ],
    pedigreeParas: TIDAL_RETURN_STACKED_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when bond markets deliver positive total return while <strong>managed-futures trends persist</strong> across rates, FX, or commodities, adding a layer of diversified alpha on top of the core fixed-income allocation rather than replacing it.',
      'Underperforms when <strong>fast mean-reversion</strong> repeatedly stops out trend signals while bond markets trade sideways or decline, collapsing the contribution from both sleeves simultaneously and leaving financing costs unearned.',
    ],
    officialUrl: 'https://www.returnstackedetfs.com/rsbt-return-stacked-bonds-managed-futures/',
    officialLabel: 'Return Stacked ETFs (RSBT)',
  },

  rsst: {
    yahooSymbol: 'RSST',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'RSST — Return Stacked U.S. Stocks & Managed Futures ETF',
    displayTicker: 'RSST',
    issuer: 'Tidal / Return Stacked ETFs',
    inception: 'Sep 5, 2023',
    addedToSite: '2026-04-17',
    structure: 'Return-stacked US equity + managed futures',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '1.04%',
    aum: '~$340M',
    pageTitle: 'RSST ETF — Alpha Stacking',
    description: 'Return Stacked U.S. Stocks & Managed Futures ETF (RSST).',
    contentFormat: 'html',
    lede:
      'RSST targets roughly dollar-for-dollar large-cap U.S. equity alongside a systematic managed-futures sleeve—return stacking in a single ticker.',
    strategyParas: [
      'RSST holds roughly a dollar of U.S. large-cap equity and a dollar of systematic managed-futures exposure per dollar invested: futures, swaps, and cash collateral bring both sleeves to the same capital before fees and roll costs.',
      'The CTA sleeve trend-follows across rates, FX, and commodities. When equity and trend signals disagree, the real question is whether trends are big enough to offset the financing and roll costs that come with leveraged futures.',
    ],
    pedigreeParas: TIDAL_RETURN_STACKED_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when equities grind higher while managed futures harvest <strong>directional trends</strong> elsewhere, rates breaking one way, dollar trends, or commodity curves, so the second sleeve diversifies equity path risk instead of doubling it.',
      'Underperforms in <strong>fast mean-reversion</strong> or liquidity shocks that invert signals. Favorable: <strong>growth</strong> environment (persistent macro trends across rates, FX, and commodities with orderly futures markets). Hostile: choppy tape where equity and futures signals reverse together.',
    ],
    officialUrl:
      'https://www.returnstackedetfs.com/rsst-return-stacked-us-stocks-managed-futures/',
    officialLabel: 'Return Stacked ETFs (RSST)',
  },

  rsit: {
    yahooSymbol: 'RSIT',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'RSIT — Return Stacked International Stocks & Managed Futures ETF',
    displayTicker: 'RSIT',
    issuer: 'Tidal / Return Stacked ETFs',
    inception: 'May 5, 2026',
    addedToSite: '2026-05-20',
    structure: 'Return-stacked international equity + managed futures',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.98%',
    aum: '~$16M',
    pageTitle: 'RSIT ETF — Alpha Stacking',
    description: 'Return Stacked International Stocks & Managed Futures ETF (RSIT).',
    contentFormat: 'html',
    lede:
      'RSIT targets roughly dollar-for-dollar large-cap international equity alongside a systematic managed-futures sleeve, extending the Return Stacked® approach beyond U.S. large caps.',
    strategyParas: [
      'The equity sleeve is implemented primarily through SPDW (SPDR Portfolio Developed World ex-US ETF) plus international equity index futures. The managed-futures sleeve uses a blended replication approach: 30% top-down regression matching against leading CTA funds, 70% bottom-up time-series momentum and breakout signals across equities, rates, FX, and commodities.',
      'For each dollar invested RSIT targets roughly one dollar of international equity notional and one dollar of managed-futures notional. Daily rebalancing keeps both sleeves near target, but futures gains and losses may realize gains frequently, creating an above-average distribution burden relative to equity-only wrappers.',
    ],
    pedigreeParas: TIDAL_RETURN_STACKED_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when international equities lead a sustained re-rating, such as EAFE/EM catch-up windows, while <strong>managed-futures trends persist</strong> across rates, FX, and commodities, delivering non-correlated return on top of equity participation.',
      'Underperforms when <strong>fast mean-reversion</strong> repeatedly stops out trend signals and international equity performance lags U.S. benchmarks simultaneously, combining a weaker equity sleeve with a whipsawing overlay.',
    ],
    officialUrl: 'https://www.returnstackedetfs.com/rsit/',
    officialLabel: 'Return Stacked ETFs (RSIT)',
  },

  ntsd: {
    yahooSymbol: 'NTSD',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    allEquityStack: true,
    h1Title: 'NTSD — WisdomTree Efficient U.S. Plus International Equity Fund',
    displayTicker: 'NTSD',
    issuer: 'WisdomTree',
    inception: 'Mar 19, 2026',
    addedToSite: '2026-04-17',
    structure: 'Capital-efficient US + international equity',
    mer: '0.35%',
    aum: '~$420M',
    pageTitle: 'NTSD ETF — Alpha Stacking',
    description: 'WisdomTree Efficient U.S. Plus International Equity Fund (NTSD).',
    contentFormat: 'html',
    lede:
      'NTSD is a capital-efficient 90/60-style sleeve: U.S. large-cap equities plus developed international equity exposure via futures and related instruments.',
    strategyParas: [
      'WisdomTree’s “efficient” line uses futures and swaps to add developed international beta on top of a U.S. equity sleeve without doubling cash equity. The notional targets shift as roll conditions and markets change.',
      'Roll yield on international equity index futures can diverge from owning local shares for years at a time. Comparing realized performance against a 50/50 VTI/VEA split shows where implementation adds or subtracts.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when EAFE-style markets rerate faster than U.S. large caps while futures implementation stays cheap, the classic <strong>“international catches up”</strong> window with orderly currency markets.',
      'Underperforms when <strong>the dollar rips and international disappoints</strong>, and futures sit in contango simultaneously; this is still equity risk stacked across regions, not a hedge fund, favorable environments are broad non-U.S. leadership, not every U.S. drawdown.',
    ],
    officialUrl:
      'https://www.wisdomtree.com/investments/etfs/capital-efficient/ntsd',
    officialLabel: 'WisdomTree (NTSD)',
    efficiency: {
      capital: {
        tooltip: insufficientHistoryTooltip(NTSD_CAPITAL_SLEEVE_P2),
        gradedTooltipOverride: capitalEfficiencyTooltip(NTSD_CAPITAL_SLEEVE_P2),
      },
    },
  },

  gde: {
    yahooSymbol: 'GDE',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'GDE — WisdomTree Efficient Gold Plus Equity Strategy Fund',
    displayTicker: 'GDE',
    issuer: 'WisdomTree',
    inception: 'Mar 15, 2022',
    addedToSite: '2026-04-17',
    structure: 'Capital-efficient US equity + gold',
    capitalBucketExposurePct: 80,
    alphaBucketExposurePct: 80,
    mer: '0.20%',
    aum: '~$950M',
    pageTitle: 'GDE ETF — Alpha Stacking',
    description: 'WisdomTree Efficient Gold Plus Equity Strategy Fund (GDE).',
    contentFormat: 'html',
    lede:
      'GDE pairs large-cap U.S. equity exposure with a layered gold futures overlay—capital-efficient exposure to both stocks and gold.',
    strategyParas: [
      'GDE is a barbell: U.S. large-cap equity for growth and carry, gold futures for convexity in real-rate shocks and geopolitical stress. WisdomTree’s methodology documents define how much notional gold sits per dollar of equity.',
      'Gold futures carry (contango/backwardation) and equity margin can interact in stress. If one leg gaps while the other is closed, NAV rebalancing can create short-term tracking noise.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when equities trend but investors want <strong>insurance against real-rate spikes</strong>: gold often pays on the margin in the <strong>inflation</strong> environment, when the Fed is perceived as behind the curve or geopolitical risk reprices safe havens.',
      'Underperforms when <strong>real yields rise</strong> and risk appetite stays firm: gold grinds lower in those windows, and stacking doesn\'t create diversification where none exists. Favorable: <strong>inflation</strong> environment (real yields falling or geopolitical safe-haven demand). Hostile: real yields rising with firm risk appetite.',
    ],
    officialUrl:
      'https://www.wisdomtree.com/investments/etfs/capital-efficient/gde',
    officialLabel: 'WisdomTree (GDE)',
  },

  wdig: {
    yahooSymbol: 'WDIG',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'WDIG — WisdomTree Efficient Rare Earth Plus Strategic Metals Fund',
    displayTicker: 'WDIG',
    issuer: 'WisdomTree',
    inception: 'May 7, 2026',
    addedToSite: '2026-05-20',
    structure: 'Rare earth and strategic metals miners + base-metals futures',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 90,
    mer: '0.55%',
    aum: '—',
    pageTitle: 'WDIG ETF — Alpha Stacking',
    description: 'WisdomTree Efficient Rare Earth Plus Strategic Metals Fund (WDIG).',
    contentFormat: 'html',
    lede:
      '<strong>WDIG</strong> pairs equity in rare earth and strategic metals miners with a base-metals futures overlay, targeting capital-efficient exposure across the critical-minerals supply chain.',
    strategyParas: [
      'The equity sleeve holds mining companies across market caps focused on rare earth elements and strategic metals including lithium, cobalt, copper, nickel, zinc, and related industrial materials. The futures sleeve overlays CME/LME-listed contracts across aluminum, cobalt, copper, lead, lithium, nickel, platinum, silver, tin, and zinc, implemented through a Cayman subsidiary.',
      'WisdomTree runs the portfolio with proprietary research, co-managed with Mellon Investments Corporation. Because the futures leg introduces leverage on top of already-cyclical mining equities, sleeve interactions matter: both sides can sell together in broad risk-off tapes while diverging sharply when futures curves price structural supply constraints differently from equity sentiment.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when the <strong>green-energy transition</strong> and industrial demand drive sustained rallies in base and rare earth metals, with miners re-rating on higher realized prices while futures curves stay in backwardation and provide positive roll yield.',
      'Underperforms when <strong>risk-off rotation hits cyclicals</strong> broadly, compressing miners independently of metals spot moves, or when futures contango erodes roll yield while equity sentiment is already cautious on China demand.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/wdig',
    officialLabel: 'WisdomTree (WDIG)',
  },

  gdmn: {
    yahooSymbol: 'GDMN',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'GDMN — WisdomTree Efficient Gold Plus Gold Miners Strategy Fund',
    displayTicker: 'GDMN',
    issuer: 'WisdomTree',
    inception: 'Dec 16, 2021',
    addedToSite: '2026-04-25',
    structure: 'Gold miners + gold futures stack',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 90,
    mer: '0.45%',
    aum: '~$232M',
    pageTitle: 'GDMN ETF — Alpha Stacking',
    description: 'WisdomTree Efficient Gold Plus Gold Miners Strategy Fund (GDMN).',
    contentFormat: 'html',
    lede:
      'GDMN stacks global gold miners equity exposure with a leveraged gold-futures sleeve to target a higher-conviction precious-metals expression in one ETF wrapper.',
    strategyParas: [
      'GDMN holds two sleeves: equity in gold mining companies plus U.S.-listed gold futures collateralized with Treasury and cash instruments. The futures leg introduces leverage and can amplify both upside and downside versus a miners-only allocation.',
      'The key implementation drivers are futures curve shape, collateral yield, and miners-equity sensitivity to operational/geographic shocks. In stress, miners can trade like cyclical equities while gold futures respond more directly to real rates and dollar moves—so sleeve interaction matters more than headline metals direction.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when <strong>gold and miners rally together</strong>: typically in falling-real-yield or policy-uncertainty environments where bullion strength feeds earnings leverage in miners. In those windows, the futures sleeve can add convex upside to equity participation.',
      'Underperforms in rising <strong>real yields</strong>, stronger dollar trends, or equity-led selloffs where <strong>miners de-rate faster than bullion</strong>.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/gdmn',
    officialLabel: 'WisdomTree (GDMN)',
  },

  foxy: {
    yahooSymbol: 'FOXY',
    hubCategoryId: 'single-asset-managed-futures',
    badge: 'Managed futures - single asset',
    h1Title: 'FOXY — Simplify Currency Strategy ETF',
    displayTicker: 'FOXY',
    issuer: 'Simplify Asset Management',
    inception: 'Feb 3, 2025',
    addedToSite: '2026-05-23',
    structure: 'Systematic currency: EM carry + G10 mean reversion',
    mer: '0.81%',
    aum: '~$314M',
    pageTitle: 'FOXY ETF — Alpha Stacking',
    description: 'Simplify Currency Strategy ETF (FOXY): systematic EM carry and G10 mean-reversion strategy via currency forwards and futures.',
    contentFormat: 'html',
    lede: 'FOXY harvests two systematic currency return premia in one actively managed wrapper: a <strong>long/short emerging market carry trade</strong> (long high-yield EM currencies, short low-yield) and a <strong>G10 mean-reversion strategy</strong> (developed-market currencies faded at historical extremes), implemented via forwards and futures over a T-bill collateral base.',
    strategyParas: [
      'The EM sleeve runs a carry trade across eight currency pairs vs USD: Simplify goes long the four with the highest yield differentials and shorts the four with the lowest, sizing each position by realized volatility to limit single-currency concentration risk. The G10 sleeve takes mean-reversion positions across ten developed-market currencies (AUD, CAD, EUR, JPY, NZD, NOK, GBP, SEK, CHF, USD), fading extended deviations from historical norms with technical signals rather than macro forecasts. T-bills and money market instruments (~74% of NAV) serve as collateral and add short-duration carry on the cash book.',
      'The two-engine design targets genuine decorrelation from equities and bonds. EM carry earns its premium in risk-on, stable-rate environments; G10 mean reversion is more environment-agnostic, engaging when developed currencies push to historically extreme levels. Portfolio leverage is calibrated by volatility metrics applied at the position, sleeve, and portfolio level, which compresses notional in dislocated tape.',
    ],
    pedigreeParas: ped(
      `FOXY is managed by the Simplify Asset Management investment team: David Berns, PhD (CIO) and Ken Miller (Portfolio Manager) co-managed the fund from its February 2025 launch; Chris Getter (Emerging Markets Strategist) was added in October 2025 to deepen the EM currency capability. Simplify manages approximately $6.1B in ETF assets, built primarily on derivatives-centric structures across volatility, convexity, and systematic strategies.`,
      `The EM carry trade is one of the most documented return premia in institutional FX literature, with decades of evidence across macro hedge funds and systematic currency programs. FOXY's contribution is packaging it alongside G10 mean reversion in a no-K-1 listed wrapper accessible to RIA and retail portfolios that have historically lacked a clean standalone currency vehicle.`,
      SIMPLIFY_PEDIGREE_CAUTION,
    ),
    outperfParas: [
      'Outperforms when EM interest rate differentials are <strong>wide and stable</strong>: the carry trade captures the rate spread in calm risk-on environments, and G10 currencies revert from trend-extended levels without sudden macro gaps.',
      'Underperforms when a <strong>dollar flight-to-quality spike compresses EM simultaneously</strong>: carry crashes tend to be sudden and asymmetric, with high-yield EM pairs gapping lower together in global deleveraging; the G10 mean-reversion sleeve may partially offset if developed-market trends also reverse, but both engines can correlate in a synchronized risk-off episode.',
    ],
    officialUrl: 'https://www.simplify.us/etfs/foxy-simplify-currency-strategy-etf',
    officialLabel: 'Simplify Asset Management (FOXY)',
  },

  flsp: {
    yahooSymbol: 'FLSP',
    hubCategoryId: 'premia-systematic-alternatives',
    badge: 'Premia and systematic alternatives',
    h1Title: 'FLSP — Franklin Systematic Style Premia ETF',
    displayTicker: 'FLSP',
    issuer: 'Franklin Templeton',
    inception: 'Dec 18, 2019',
    addedToSite: '2026-04-17',
    structure: 'Systematic style-premia alternatives',
    mer: '0.65%',
    aum: '~$55M',
    pageTitle: 'FLSP ETF — Alpha Stacking',
    description: 'Franklin Systematic Style Premia ETF (FLSP).',
    contentFormat: 'html',
    lede:
      'FLSP is an actively managed alternatives-leaning ETF targeting style premia and multi-asset long/short sleeves with an absolute-return posture.',
    strategyParas: [
      'FLSP is a systematic multi-sleeve book: signals tied to style premia (value, momentum, carry analogues) implemented with futures, swaps, and long/short equity. Gross exposure and leverage can vary materially quarter to quarter.',
      'Because sleeves rebalance with model output, headline beta can look nothing like the S&P 500 even when equities are inside the portfolio. Shareholder reports show the current net and factor tilts.',
    ],
    pedigreeParas: ped(
      `Franklin Templeton is a top-tier global active manager with deep quant and multi-asset benches; FLSP sits inside that ecosystem rather than a garage-shop factor ETF. Operational risk and compliance depth match a multi-sleeve systematic strategy at this complexity.`,
      `Franklin Resources reported preliminary group AUM of about $1.68 trillion at Dec. 31, 2025—scale that matters for prime brokerage relationships and swap line capacity, even if FLSP itself is a satellite sleeve on the balance sheet.`,
    ),
    outperfParas: [
      'Outperforms when <strong>style and cross-asset spreads are wide</strong> that systematic long/short books earn after transaction costs, think post-shock mean reversion, leadership handoffs between growth and value, or rates markets that trend instead of chop.',
      'Underperforms when <strong>factors whipsaw</strong> and financing tightens. favorable environments are dispersion-rich, not low-vol grind higher where every sleeve pays a vig to stay hedged.',
    ],
    officialUrl:
      'https://www.franklintempleton.com/investments/options/exchange-traded-funds/products/28388/SINGLCLASS/franklin-liberty-systematic-style-premia-etf/FLSP',
    officialLabel: 'Franklin Templeton (FLSP)',
  },

  ialt: {
    yahooSymbol: 'IALT',
    hubCategoryId: 'premia-systematic-alternatives',
    badge: 'Premia and systematic alternatives',
    h1Title: 'IALT — iShares Systematic Alternatives Active ETF',
    displayTicker: 'IALT',
    issuer: 'BlackRock iShares',
    inception: 'Dec 9, 2025',
    addedToSite: '2026-04-17',
    structure: 'Multi-strategy systematic alternatives',
    mer: '~0.99%',
    aum: '~$110M',
    pageTitle: 'IALT ETF — Alpha Stacking',
    description: 'iShares Systematic Alternatives Active ETF (IALT).',
    contentFormat: 'html',
    lede:
      'IALT is BlackRock’s actively managed multi-strategy systematic alternatives ETF—built to rotate risk across market-neutral, strategic-premia, and dynamic macro sleeves rather than loading a single equity factor.',
    strategyParas: [
      'IALT runs three sleeves: a market-neutral book (relative positions across single names), a strategic-premia book (relative value across countries and asset classes tied to valuation, sentiment, growth, and inflation signals), and a dynamic macro book that can take directional equity and credit risk when models favor it.',
      'The fund uses swaps, futures, options, and forwards across global equities, rates, credit, and commodities. Sleeves rebalance with model output, so headline exposures can look different quarter to quarter.',
    ],
    pedigreeParas: ped(
      `BlackRock Fund Advisors serves as investment adviser; the listed portfolio managers sit with BlackRock’s Systematic Investing franchise—the same global quant organization that runs large institutional systematic books. BlackRock, Inc. reported about $14.0 trillion in total assets under management at Dec. 31, 2025 (annual filing / earnings), providing infrastructure, data, and compliance depth behind the ETF wrapper.`,
      `iShares is BlackRock’s retail ETF brand. IALT is a newer sleeve with a short live track record compared to flagship beta funds.`
    ),
    outperfParas: [
      'Outperforms when <strong>security-level dispersion</strong>, cross-country valuation gaps, or macro inflection points matter more than owning a static 60/40 mix, market-neutral books can earn when pair trades work, strategic premia can monetize macro tilts, and the dynamic macro sleeve can add convexity when trends break.',
      'Underperforms when <strong>every sleeve faces hostile conditions at once</strong>: tight liquidity, correlated selloffs, or sharp reversals that whipsaw models), multi-strategy fees and implementation drag show up quickly, favorable environments are those where at least one pillar is clearly “open for business,” not when all markets grind in sync.',
    ],
    officialUrl: 'https://www.ishares.com/us/products/346898/ishares-systematic-alternatives-active-etf',
    officialLabel: 'iShares (IALT)',
  },

  caos: {
    yahooSymbol: 'CAOS',
    hubCategoryId: 'volatility',
    badge: 'Volatility',
    h1Title: 'CAOS — Alpha Architect Tail Risk ETF',
    displayTicker: 'CAOS',
    issuer: 'Alpha Architect',
    inception: 'Aug 14, 2013',
    addedToSite: '2026-04-17',
    structure: 'Tail-risk options',
    mer: '0.63%',
    aum: '~$42M',
    pageTitle: 'CAOS ETF — Alpha Stacking',
    description: 'Alpha Architect Tail Risk ETF (CAOS).',
    contentFormat: 'html',
    lede:
      'CAOS uses S&P 500-linked option structures to express convexity and tail hedging alongside or instead of plain equity beta.',
    strategyParas: [
      'CAOS is not a passive put ladder. Alpha Architect uses rules-based S&P 500-linked options (puts, spreads, or combinations) with explicit budgets for premium spend and roll cadence.',
      'Theta bleed is the product: you are renting crash convexity. If implied volatility collapses after you buy protection, NAV can fall even when stocks are flat—size the sleeve as insurance, not core beta.',
    ],
    pedigreeParas: ped(
      `Alpha Architect built its brand publishing factor research and transparent rules before launching ETFs; CAOS inherits that culture—prospectus language tends to be precise about what is systematic versus manager discretion in vol environments.`,
      `Firm AUM is boutique versus BlackRock, but the sponsor’s audience is advisor-quant literate—expect frequent methodology blogs and updates when option markets environment-shift, which matters more for tail products than for vanilla indexers.`,
    ),
    outperfParas: [
      'Outperforms when realized volatility and gap risk exceed what option prices implied: sharp drawdowns, correlation spikes, or liquidity events where <strong>convexity pays multiples</strong> of the carry burned in calm quarters.',
      'Underperforms in <strong>grind-higher, low-vol bull markets</strong> and can lose fast if you buy protection into a vol spike that mean-reverts; favorable tape is episodic stress, not buy-and-hold compounding.',
    ],
    officialUrl: 'https://funds.alphaarchitect.com/caos/',
    officialLabel: 'Alpha Architect (CAOS)',
  },

  sso: {
    yahooSymbol: 'SSO',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs',
    h1Title: 'SSO — ProShares Ultra S&P500',
    displayTicker: 'SSO',
    issuer: 'ProShares',
    inception: 'Jun 2006',
    addedToSite: '2026-04-22',
    structure: '2x daily S&P 500 leverage',
    mer: '0.89%',
    aum: '~$7.5B',
    pageTitle: 'SSO ETF — Alpha Stacking',
    description: 'ProShares Ultra S&P500 (SSO): 2× daily S&P 500 leverage. How it works, when it earns, and how to size it as an equity sleeve in an alpha stacking portfolio.',
    contentFormat: 'html',
    lede:
      'SSO delivers 2× the daily return of the S&P 500, reset at the close of each session.',
    strategyParas: [
      `SSO resets its leverage daily — each day's target is 2× the S&P 500's return for that day. That means the longer you hold it, the more its returns depend on the path the market takes, not just the start and end points. A market that grinds up steadily lets daily compounding work in your favor; a market that whipsaws — down 3%, up 3%, down 3% — bleeds the position even if it ends flat.`,
      'This is not a flaw in the fund; it is the mathematical property of daily-reset leverage. The implication for portfolio construction is that SSO works best as a deliberate equity sleeve in a multi-sleeve portfolio, sized so the overall portfolio beta stays near 1.0, with other sleeves to pick up the slack in choppy or declining markets.',
    ],
    pedigreeParas: PROSHARES_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms in sustained equity uptrends with relatively calm day-to-day moves, the kind of environment where the S&P 500 is trending higher over weeks and months without big reversals. Daily compounding works in your favor when <strong>volatility is low and direction is clear</strong>.',
      'Underperforms in <strong>choppy, directionless markets</strong> and takes outsized damage in sharp sell-offs, since losses compound the same way gains do. As an equity sleeve in an alpha stacking portfolio, SSO requires other sleeves to earn while equity is pausing or declining.',
    ],
    officialUrl: 'https://www.proshares.com/our-etfs/leveraged-and-inverse/sso',
    officialLabel: 'ProShares (SSO)',
  },

  wx: {
    yahooSymbol: 'WX',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs',
    h1Title: 'WX: Corgi All World 2x Daily ETF',
    displayTicker: 'WX',
    issuer: 'Corgi Strategies, LLC',
    inception: 'Jun 3, 2026',
    addedToSite: '2026-09-16',
    structure: '2x daily global equity leverage',
    mer: '0.20%',
    aum: '~$0.4M',
    pageTitle: 'WX ETF: Alpha Stacking',
    description:
      'Corgi All World 2x Daily ETF (WX): 2x daily leverage on Vanguard Total World Stock ETF (VT).',
    contentFormat: 'html',
    betaBenchmarkSymbol: 'VT',
    lede:
      'WX targets <strong>2× daily global equity exposure</strong> by seeking twice the daily return of the Vanguard Total World Stock ETF (VT), which spans U.S., developed-market, and emerging-market stocks.',
    strategyParas: [
      'WX is a daily-reset leveraged fund, not a 2× buy-and-hold version of VT. It uses total return swaps, and may use futures and options, to keep exposure near 200% of net assets at each trading-day rebalance.',
      'That reset makes the path matter. A steady global advance can compound favorably, while reversals and high realized volatility erode returns even when VT finishes a longer period near where it began. Its low headline expense ratio does not remove swap spreads, financing conditions, or the risk of a small new fund.',
    ],
    pedigreeParas: ped(
      'Corgi Strategies, LLC is a new SEC-registered adviser, founded in July 2025. WX listed on Cboe BZX in June 2026, so its live operating history, assets, and secondary-market liquidity remain limited compared with established leveraged-ETF sponsors.',
      'The fund’s portfolio is swap-based. Counterparty exposure, collateral management, and daily rebalance execution are central to tracking VT at 2×, especially around global-market gaps when the U.S. listing is open but overseas markets are closed.'
    ),
    outperfParas: [
      'WX can outperform in a <strong>persistent, broad global equity advance</strong>, particularly when U.S., developed, and emerging-market stocks participate and daily volatility stays contained. That is the tape where daily leverage has room to compound rather than repeatedly resize after losses.',
      'WX is hostile to <strong>high-volatility, reversing global equity markets</strong>, as well as deep bear markets and cross-market gaps. Daily resets magnify losses and volatility drag. <em>Favorable tape:</em> persistent, broad global equity advance with contained realized volatility. <em>Hostile tape:</em> high-volatility, reversing global equity markets with frequent gap moves.',
    ],
    officialUrl: 'https://corgiinvest.com/wx',
    officialLabel: 'Corgi Invest (WX)',
  },

  upro: {
    yahooSymbol: 'UPRO',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs',
    h1Title: 'UPRO — ProShares UltraPro S&P500',
    displayTicker: 'UPRO',
    issuer: 'ProShares',
    inception: 'Jun 2009',
    addedToSite: '2026-04-22',
    structure: '3x daily S&P 500 leverage',
    mer: '0.91%',
    aum: '~$5.0B',
    pageTitle: 'UPRO ETF — Alpha Stacking',
    description: 'ProShares UltraPro S&P500 (UPRO): 3x daily S&P 500 leverage.',
    contentFormat: 'html',
    lede:
      'UPRO targets three times the daily return of the S&P 500, before fees and expenses, using listed derivatives and collateral management.',
    strategyParas: [
      'UPRO is a high-octane daily reset vehicle: it seeks ~3x of each day’s S&P 500 move, then rebalances notional for the next session. Over multi-day windows, realized outcomes depend heavily on volatility and sequence of returns.',
      'This structure is generally used for tactical views or explicitly risk-managed overlays. In sustained trends, compounding can amplify returns; in volatile two-way markets, volatility drag can materially erode performance versus simple 3x intuition.',
    ],
    pedigreeParas: PROSHARES_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms in <strong>persistent broad-equity bull runs</strong> where index breadth and earnings momentum keep S&P trend strength intact for extended periods.',
      'Underperforms in repeated sharp reversals and <strong>panic deleveraging</strong>, where daily-reset convexity works against holders.',
    ],
    officialUrl: 'https://www.proshares.com/our-etfs/leveraged-and-inverse/upro',
    officialLabel: 'ProShares (UPRO)',
  },

  qld: {
    yahooSymbol: 'QLD',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs',
    h1Title: 'QLD — ProShares Ultra QQQ',
    displayTicker: 'QLD',
    issuer: 'ProShares',
    inception: 'Jun 2006',
    addedToSite: '2026-04-22',
    structure: '2x daily Nasdaq-100 leverage',
    mer: '0.95%',
    aum: '~$9.0B',
    pageTitle: 'QLD ETF — Alpha Stacking',
    description: 'ProShares Ultra QQQ (QLD): 2x daily Nasdaq-100 leverage.',
    contentFormat: 'html',
    lede:
      'QLD delivers 2× the daily return of the Nasdaq-100, reset at the close of each session.',
    strategyParas: [
      'QLD gives levered access to Nasdaq-100 beta with a daily reset, typically implemented through index swaps and futures rather than cash stock replication. That makes path and volatility just as important as directional conviction.',
      'Because the underlying index is growth and tech heavy, macro rate shifts and valuation compression can produce larger swings than broad-market leverage funds. Position sizing and rebalance discipline matter more than simple long-only assumptions.',
    ],
    pedigreeParas: PROSHARES_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when <strong>mega-cap growth leadership is persistent</strong> and the Nasdaq-100 trend is strong with relatively contained realized volatility.',
      'Underperforms in <strong>violent factor rotations</strong> and whipsaw rate shocks are usually adverse for daily-reset leveraged Nasdaq exposure.',
    ],
    officialUrl: 'https://www.proshares.com/our-etfs/leveraged-and-inverse/qld',
    officialLabel: 'ProShares (QLD)',
  },

  tqqq: {
    yahooSymbol: 'TQQQ',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs',
    h1Title: 'TQQQ — ProShares UltraPro QQQ',
    displayTicker: 'TQQQ',
    issuer: 'ProShares',
    inception: 'Feb 2010',
    addedToSite: '2026-04-22',
    structure: '3x daily Nasdaq-100 leverage',
    mer: '0.86%',
    aum: '~$23B',
    pageTitle: 'TQQQ ETF | Portfolio Allocations and Price History',
    description: 'See how Alpha Quadrants uses a 5% TQQQ position, what it pairs with, and how the annually rebalanced portfolio has performed.',
    contentFormat: 'html',
    lede:
      'TQQQ targets three times the daily return of the Nasdaq-100 Index, before fees and expenses, via derivative exposure and daily rebalancing.',
    strategyParas: [
      'TQQQ is one of the highest-beta mainstream index ETFs: it resets to ~3x Nasdaq-100 exposure each day, so compounding dominates medium-horizon outcomes. Trend helps; chop and volatility drag hurt.',
      'It is generally used as a tactical expression on growth leadership, not a passive core allocation. Funding costs, derivative execution, and index concentration all matter when volatility rises.',
    ],
    pedigreeParas: PROSHARES_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms dramatically in <strong>sustained Nasdaq uptrends</strong> where breadth and earnings revisions keep growth leadership intact over long stretches.',
      'Underperforms in <strong>sudden style reversals</strong> and liquidity shocks, the primary failure mode for 3x daily exposure.',
    ],
    officialUrl: 'https://www.proshares.com/our-etfs/leveraged-and-inverse/tqqq',
    officialLabel: 'ProShares (TQQQ)',
  },

  spmo: {
    yahooSymbol: 'SPMO',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'SPMO — Invesco S&P 500 Momentum ETF',
    displayTicker: 'SPMO',
    issuer: 'Invesco',
    inception: 'Oct 2015',
    addedToSite: '2026-04-17',
    structure: 'US large-cap momentum factor',
    mer: '0.13%',
    aum: '~$13B',
    pageTitle: 'SPMO ETF — Alpha Stacking',
    description: 'Invesco S&P 500 Momentum ETF (SPMO): large-cap U.S. momentum factor.',
    contentFormat: 'html',
    lede:
      'SPMO tracks the S&P 500 Momentum Index—large-cap U.S. names with stronger risk-adjusted momentum scores, rebalanced on a published rules schedule.',
    strategyParas: [
      'S&P’s momentum index ranks S&P 500 constituents on risk-adjusted price strength over a defined lookback, then rebalances semiannually—so you inherit concentrated winners (often mega-cap growth) until the next rebalance forces turnover.',
      'Momentum crashes happen when leadership flips between rebalances. S&P Dow Jones methodology includes volatility scaling and buffer rules that damp (but do not eliminate) whipsaw.',
    ],
    pedigreeParas: ped(
      `Invesco is a top-five ETF issuer by listed assets with deep capital markets and securities lending infrastructure; SPMO benefits from tight tracking and liquidity in a crowded factor category.`,
      `Invesco Ltd. reported preliminary AUM of about $2.17 trillion at Dec. 31, 2025—scale that supports tight spreads on a $13B sleeve even when momentum names are the most crowded trades in the market.`,
    ),
    outperfParas: [
      'Outperforms when <strong>trends persist longer than expected</strong>: AI capex cycles, narrow leadership, or sector rotations where winners keep winning into the next rebalance.',
      'Underperforms in <strong>sharp factor reversals</strong> (growth to value handoffs) and after parabolic moves that mean-revert between index rebalances; favorable tape is trending, orderly liquidity, not every risk-on rip.',
    ],
    officialUrl:
      'https://www.invesco.com/us/financial-products/etfs/product-detail?audienceType=Investor&ticker=SPMO',
    officialLabel: 'Invesco (SPMO)',
  },

  fmtm: {
    yahooSymbol: 'FMTM',
    hubCategoryId: 'factor-momentum',
    badge: 'Factor - Momentum',
    h1Title: 'FMTM - MarketDesk Focused U.S. Momentum ETF',
    displayTicker: 'FMTM',
    issuer: 'MarketDesk',
    inception: 'Mar 20, 2025',
    addedToSite: '2026-06-22',
    structure: 'Active quantitative US momentum',
    mer: '0.45%',
    aum: '~$186M',
    pageTitle: 'FMTM ETF - Alpha Stacking',
    description: 'MarketDesk Focused U.S. Momentum ETF (FMTM): active, quantitative U.S. momentum with a shorter lookback that rotates between offense and defense.',
    contentFormat: 'html',
    lede:
      'FMTM is an active <strong>quantitative momentum</strong> sleeve: a focused book of 30 to 50 large and mid-cap U.S. names ranked on relative strength, using a shorter lookback so the portfolio can rotate toward defensive leaders during drawdowns rather than staying pinned to last year\'s winners.',
    strategyParas: [
      'MarketDesk Indices ranks U.S. large and mid caps on relative momentum, then holds the strongest 30 to 50 names. The shorter lookback is the design choice: it reacts faster to leadership changes than a standard 12-month momentum screen, so the book can shift from offense to defense when the tape turns, at the cost of higher turnover and more sensitivity to short-term noise.',
      'Concentration and faster signals cut both ways. In a clean trend the focused book compounds leadership; in choppy tape the quick rotation can buy into moves that immediately reverse. As a young ETF, spreads and premium/discount to NAV can widen in stress. The methodology and rebalance cadence are in the prospectus.',
    ],
    pedigreeParas: ped(
      `MarketDesk Indices LLC is the sub-adviser and signal provider; the fund runs on the Empowered Funds (ETF Architect) operating platform with PINE Distributors handling distribution. That splits the roles cleanly: MarketDesk owns the momentum research, ETF Architect owns the regulatory and trading infrastructure.`,
      `MarketDesk is a specialist research shop rather than a mega-issuer, and firm-wide AUM is not widely published; the fund itself is small, so liquidity is part of the return profile. Verify the prospectus and Form ADV for adviser detail and current assets before allocating meaningful capital.`,
    ),
    outperfParas: [
      'Outperforms when <strong>price trends persist</strong>: durable sector or megacap leadership that compounds quarter over quarter lets the momentum screen keep riding winners, the trending growth environment where strength begets strength.',
      'Underperforms in <strong>sharp factor rotations</strong> and choppy, mean-reverting tape where the shorter lookback rotates into moves that immediately reverse; favorable conditions are orderly trends with follow-through, not whipsaw that punishes a fast, focused momentum book.',
    ],
    officialUrl: 'https://www.marketdeskindices.com/fmtm',
    officialLabel: 'MarketDesk (FMTM)',
  },

  vflo: {
    yahooSymbol: 'VFLO',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'VFLO — VictoryShares Free Cash Flow ETF',
    displayTicker: 'VFLO',
    issuer: 'Victory Capital',
    inception: 'Jun 2023',
    addedToSite: '2026-04-17',
    structure: 'US free-cash-flow factor',
    mer: '0.44%',
    aum: '~$6B',
    pageTitle: 'VFLO ETF — Alpha Stacking',
    description: 'VictoryShares Free Cash Flow ETF (VFLO): large-cap cash-cows / FCF sleeve.',
    contentFormat: 'html',
    lede:
      'VFLO targets large-cap U.S. names with attractive free-cash-flow yield versus a broad large/mid benchmark—a “cash cows” equity factor sleeve.',
    strategyParas: [
      'Victory’s index sorts the eligible universe for free-cash-flow yield and related quality screens, then weights toward names that convert accounting earnings into distributable cash—expect persistent tilts to cash-rich sectors (tech platforms with ads, healthcare cash machines, selective industrials) versus asset-heavy cyclicals.',
      'FCF yield is backward-looking: commodity or consumer cycles can flip cash conversion faster than annual statements. Comparing VFLO to profitability-focused indexes shows where capex timing changes the picture.',
    ],
    pedigreeParas: ped(
      `Victory Capital runs multi-affiliate equity boutiques under one listed holding company; VictoryShares benefits from shared index governance and capital markets coverage while the FCF methodology is Victory’s proprietary ruleset.`,
      `With about $314 billion in total client assets at year-end 2025, Victory has institutional-grade operations for a $6B factor sleeve—meaningful scale for creation/redemption even when value/cash-flow factors fall out of favor.`,
    ),
    outperfParas: [
      'Outperforms when investors pay up for <strong>balance-sheet quality</strong> and punish levered story stocks, late cycle, credit tightening, or macro ranges where <strong>cash deployment</strong> (buybacks, dividends, M&A) drives returns.',
      'Underperforms in <strong>speculative rallies</strong> where multiples expand on thin cash flows; favorable tape is fundamentals-first leadership, not meme liquidity.',
    ],
    officialUrl:
      'https://www.vcm.com/products/victoryshares-etfs/victoryshares-etfs-list/victoryshares-free-cash-flow-etf',
    officialLabel: 'VictoryShares (VFLO)',
  },

  avuv: {
    yahooSymbol: 'AVUV',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'AVUV — Avantis U.S. Small Cap Value ETF',
    displayTicker: 'AVUV',
    issuer: 'Avantis Investors',
    inception: 'Sep 2019',
    addedToSite: '2026-04-17',
    structure: 'US small-cap value factor',
    mer: '0.25%',
    aum: '~$24B',
    pageTitle: 'AVUV ETF — Alpha Stacking',
    description: 'Avantis U.S. Small Cap Value ETF (AVUV).',
    contentFormat: 'html',
    lede:
      'AVUV is an actively managed U.S. small-cap value ETF: profitability, value, and investment signals vs. a Russell 2000 Value–style opportunity set.',
    strategyParas: [
      'Avantis applies DFA-style academic tilts with real-time implementation: emphasize higher expected returns from size, value, and profitability while avoiding the junkiest balance sheets in the small-cap value box.',
      'The fund is diversified across hundreds of names but still carries small-cap liquidity and credit beta—read semiannual reports for sector tilts when banks or energy dominate the value cohort.',
    ],
    pedigreeParas: ped(
      `Avantis’s leadership came from Dimensional Fund Advisors; the shop’s DNA is market-wide diversification with systematic tilts rather than 20-name deep value bets—AVUV is the retail ETF expression of that philosophy.`,
      `American Century surpassed $300 billion in assets under supervision in Sept. 2025; Avantis is one of the fastest-growing sleeves inside that ecosystem, which matters for trading infrastructure in illiquid names.`,
    ),
    outperfParas: [
      'Outperforms when <strong>profitability spreads widen</strong> and investors rotate out of mega-cap concentration, classic “catch-up” trades after large-cap growth derates.',
      'Underperforms in liquidity-driven rallies where <strong>unprofitable small caps squeeze higher</strong>, or when credit markets seize; favorable tape is improving fundamentals with orderly funding markets, not every Fed pivot.',
    ],
    officialUrl:
      'https://www.avantisinvestors.com/avantis-investments/avantis-us-small-cap-value-etf',
    officialLabel: 'Avantis (AVUV)',
  },

  smri: {
    yahooSymbol: 'SMRI',
    hubCategoryId: 'factor-value',
    badge: 'Factor - Value',
    h1Title: 'SMRI - Bushido Capital US Equity ETF',
    displayTicker: 'SMRI',
    issuer: 'Bushido Capital / Sepio Capital',
    inception: 'Sep 13, 2023',
    addedToSite: '2026-12-29',
    structure: 'Active U.S. value equity',
    mer: '0.71%',
    aum: '~$701M',
    pageTitle: 'SMRI ETF - Alpha Stacking',
    description:
      'Bushido Capital US Equity ETF (SMRI) holds 30 to 50 U.S. stocks selected for free cash flow, returns on capital and valuation.',
    contentFormat: 'html',
    lede:
      'SMRI is an active <strong>U.S. value</strong> ETF that typically holds <strong>30 to 50 equally weighted stocks</strong>. The manager looks for profitable companies trading below the value of their expected cash flows.',
    strategyParas: [
      'The initial screen draws from the Russell 1000 and S&P 500 and excludes financial companies and unprofitable businesses. Sepio ranks the rest by free cash flow relative to enterprise value, return on invested capital and management’s capital allocation record.',
      'The manager estimates <strong>cash flow across a full business cycle</strong> to avoid mistaking peak earnings for lasting value. A falling share price can create an opportunity if the business still earns strong returns on capital. A permanent decline in margins can erase that discount.',
    ],
    pedigreeParas: ped(
      '<strong>Sepio Capital</strong> is the sub-adviser. Partner and chief investment officer John Beatson has managed SMRI since its September 2023 launch. Empowered Funds, operating as EA Advisers, serves as investment adviser.',
      'The fund charges 0.71% annually. Portfolio turnover reached 168% in the fiscal year ended July 31, 2026. Trading costs can reduce the return from buying at a discount.',
    ),
    outperfParas: [
      'Favorable tape. <strong>Value stocks re-rate</strong> as cash flows hold up and investors revisit companies they had priced for a downturn. Equal weighting gives each successful pick a meaningful impact.',
      'Hostile tape. <strong>Value discounts widen</strong> as earnings estimates fall or a handful of expensive growth stocks lead the index. The financials screen can also leave SMRI behind during a bank rally.',
    ],
    officialUrl: 'https://bushidoetf.com/smri/',
    officialLabel: 'Bushido Capital (SMRI)',
    sources: [
      {
        label: 'SEC summary prospectus (SMRI)',
        url: 'https://www.sec.gov/Archives/edgar/data/1592900/000159290026005276/bushidocapitalusequityetf.htm',
      },
    ],
  },

  rnin: {
    yahooSymbol: 'RNIN',
    hubCategoryId: 'factor-value',
    badge: 'Factor - Value',
    h1Title: 'RNIN - Bushido Capital US SMID Cap Equity ETF',
    displayTicker: 'RNIN',
    issuer: 'Bushido Capital / Sepio Capital',
    inception: 'May 14, 2025',
    addedToSite: '2026-12-23',
    structure: 'Active US SMID value equity',
    mer: '0.69%',
    aum: '~$213M',
    pageTitle: 'RNIN ETF - Alpha Stacking',
    description:
      'Bushido Capital US SMID Cap Equity ETF (RNIN): active U.S. small- and mid-cap value equity selected for free cash flow, return on capital, and valuation.',
    contentFormat: 'html',
    lede:
      'RNIN is an active <strong>U.S. SMID value</strong> ETF that pairs quantitative screens with bottom-up research to own profitable companies trading below the manager\'s estimate of intrinsic value.',
    strategyParas: [
      'RNIN normally invests at least 80% of net assets in U.S. small- and mid-cap equities, generally companies between $1 billion and $50 billion in market value. Sepio Capital screens out financials and unprofitable firms, then ranks the remaining universe on free-cash-flow generation, returns on invested capital, valuation, and management\'s capital-allocation record. It narrows that work to roughly 80 to 125 holdings using financial-statement, transcript, and discounted-cash-flow analysis.',
      'This is a <strong>high-active-share value book</strong>, not a broad small-cap index. The fund can use ETFs when the manager wants diversified exposure, and its 181% turnover in the fiscal year ended July 2026 shows that the portfolio may move much faster than a buy-and-hold value screen. Cheap stocks can stay cheap when their cash flows erode or the market continues to favor expensive growth.',
    ],
    pedigreeParas: ped(
      '<strong>Sepio Capital, LP</strong> is RNIN\'s sub-adviser; John Beatson, Sepio\'s partner and chief investment officer, has managed the fund since inception and its related Bushido Capital Fund private partnership since 2008. Empowered Funds LLC, doing business as ETF Architect, is the investment adviser and operating platform, while PINE Distributors handles distribution.',
      'RNIN launched in May 2025 and has about $213 million in net assets, so the listed ETF has a short public record despite the manager\'s longer private-fund experience. The concentrated operational chain is clear, but it is still a young active fund with less market-cycle evidence than established small-value index products.'
    ),
    outperfParas: [
      'Favorable tape: <strong>profitable SMID value re-rates</strong>, with broad earnings dispersion, stable funding conditions, and investors rewarding free cash flow and disciplined capital allocation rather than paying up for distant growth.',
      'Hostile tape: <strong>growth-led multiple expansion</strong>, or a small-cap liquidity and credit shock that makes low valuations reflect permanent impairment. The fund can also lag when a concentrated sector overweight or faster turnover misses the market\'s leadership.'
    ],
    officialUrl: 'https://bushidoetf.com/rnin/',
    officialLabel: 'Bushido Capital (RNIN)',
    sources: [
      {
        label: 'SEC summary prospectus (RNIN)',
        url: 'https://www.sec.gov/Archives/edgar/data/1592900/000159290026005275/bushidocapitalussmidcapequ.htm',
      },
    ],
  },

  afos: {
    yahooSymbol: 'AFOS',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'AFOS - ARS Focused Opportunities Strategy ETF',
    displayTicker: 'AFOS',
    issuer: 'ARS Investment Partners',
    inception: 'Jun 25, 2025',
    addedToSite: '2026-06-22',
    structure: 'Concentrated active US equity',
    mer: '0.45%',
    aum: '~$300M',
    pageTitle: 'AFOS ETF - Alpha Stacking',
    description: 'ARS Focused Opportunities Strategy ETF (AFOS): active, concentrated U.S. equity sourced from ARS Investment Partners.',
    contentFormat: 'html',
    lede:
      'AFOS is ARS Investment Partners\' <strong>concentrated active equity</strong> sleeve: roughly 30 high-conviction U.S. names chosen for valuation margin of safety and exposure to durable secular trends, not index replication.',
    strategyParas: [
      'AFOS is stock selection, not factor beta. The team buys companies across market caps where it sees the widest gap between price and intrinsic value, tilting toward businesses riding secular tailwinds (semiconductors, energy, industrials) and away from secular losers. At about 30 holdings, single positions and sector bets drive returns, so tracking error to the S&amp;P 500 is high by design.',
      'The fund can hold underlying ETFs and a cash-equivalent sleeve alongside direct equity, so net exposure and concentration shift with the opportunity set. As a young, concentrated ETF, premium/discount to NAV and bid/ask spreads can widen in stress. Read the prospectus and monthly holdings for current positioning and risk factors.',
    ],
    pedigreeParas: ped(
      `ARS Investment Partners traces to A.R. Schmeidler &amp; Co., founded in 1971, and runs separately managed accounts for high-net-worth and institutional clients. AFOS packages that long-running discretionary process in an ETF wrapper. Lead managers Sean Lawless, P. Ross Taylor III, and Andrew Schmeidler each carry roughly three to four decades of experience.`,
      `ARS is a specialist boutique rather than a mega-issuer, so consolidated firm AUM is not widely published; verify Form ADV for current assets and personnel. The boutique scale keeps incentives tied to concentrated performance, but distribution and research coverage are thinner than index-house funds.`,
    ),
    outperfParas: [
      'Outperforms when <strong>stock selection is rewarded</strong>: high-dispersion tape where cheap, secular-trend businesses re-rate and the manager\'s valuation discipline separates winners from the index, particularly in a growth environment that favors its tech and energy tilts.',
      'Underperforms when <strong>narrow index leadership dominates</strong> and a concentrated book lags a cap-weight benchmark, or when one broken thesis swamps a quarter; favorable tape is broad re-rating of undervalued franchises, not passive megacap drift.',
    ],
    officialUrl: 'https://arsinvestetfs.com/afos/',
    officialLabel: 'ARS Investment Partners (AFOS)',
  },

  strn: {
    yahooSymbol: 'STRN',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'STRN - SMART Trend 25 ETF',
    displayTicker: 'STRN',
    issuer: 'SmartWay ETFs',
    inception: 'Aug 19, 2025',
    addedToSite: '2026-06-22',
    structure: 'Systematic trend-following US large-cap equity',
    mer: '0.59%',
    aum: '~$20M',
    pageTitle: 'STRN ETF - Alpha Stacking',
    description: 'SMART Trend 25 ETF (STRN): quantitative, trend-following concentrated U.S. large-cap equity.',
    contentFormat: 'html',
    lede:
      'STRN is a <strong>quantitative momentum</strong> equity sleeve: a concentrated book of about 25 highly liquid U.S. large caps selected for technical strength, with sector exposure capped to keep the trend bet diversified across leadership.',
    strategyParas: [
      'STRN ranks large-cap U.S. equities on price-trend and technical-strength signals, then holds the highest-scoring names in a tight, roughly 25-stock portfolio. This is a long-only momentum factor expressed through stock selection: it leans into whatever sectors are leading, subject to caps that prevent a single theme from dominating. Turnover is higher than a broad index as the screen rotates into new trends.',
      'Because the book is concentrated and signal-driven, leadership reversals can hurt quickly: the names with the strongest recent trends are the ones a sharp rotation punishes first. As a young, small ETF, spreads and premium/discount to NAV can widen in stress. The prospectus details the ranking methodology and rebalance cadence.',
    ],
    pedigreeParas: ped(
      `STRN is sub-advised by Smart Wealth LLC and distributed under the SmartWay ETFs brand through Foreside Fund Services. The strategy is rules-based trend following applied to U.S. large caps, so the edge rests on signal design and execution discipline rather than discretionary calls.`,
      `SmartWay is an emerging specialist issuer, not a mega-complex; firm-wide AUM is not widely published and the fund itself is small, so liquidity is part of the return profile. Verify the prospectus and Form ADV for adviser detail and current assets before allocating meaningful capital.`,
    ),
    outperfParas: [
      'Outperforms when <strong>price trends persist</strong>: one-directional sector leadership that compounds quarter over quarter lets the momentum screen keep riding winners, the classic trending growth environment where strength begets strength.',
      'Underperforms in <strong>sharp factor rotations</strong> where last quarter\'s leaders become this quarter\'s crowded exits, and in choppy, mean-reverting tape; favorable conditions are durable trends with follow-through, not abrupt reversals that whipsaw a concentrated momentum book.',
    ],
    officialUrl: 'https://smartwayetfs.com/strn/',
    officialLabel: 'SmartWay ETFs (STRN)',
  },

  sgrt: {
    yahooSymbol: 'SGRT',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'SGRT — SMART Earnings Growth 30 ETF',
    displayTicker: 'SGRT',
    issuer: 'SmartWay ETFs',
    inception: 'Aug 2025',
    addedToSite: '2026-06-16',
    structure: 'Concentrated active US large-cap',
    mer: '0.59%',
    aum: '~$58M',
    pageTitle: 'SGRT ETF — Alpha Stacking',
    description: 'SMART Earnings Growth 30 ETF (SGRT): concentrated active U.S. large-cap growth.',
    contentFormat: 'html',
    lede:
      `SGRT is the SMART Earnings Growth 30 ETF: a concentrated, quant-driven book of roughly 30 U.S. large-cap names chosen for durable earnings growth, run with no sector or industry constraints so the model can lean wherever the strongest growth signals sit.`,
    strategyParas: [
      `The sub-adviser ranks U.S. large caps on proprietary earnings-growth and quality signals, then holds the highest-conviction names with no benchmark sector weights. The result is high active share and real single-stock concentration: the top position can run near 9% of the book.`,
      `Because the model is unconstrained and concentrated, tracking error versus the <strong>S&amp;P 500</strong> is large and a handful of holdings can drive returns. It launched in August 2025, so live history is short; the monthly holdings file is the most current read on positioning and factor tilts.`,
    ],
    pedigreeParas: ped(
      `SGRT is sub-advised by SMART Wealth LLC and issued under the SmartWay ETFs brand on the Tidal platform, with Tidal Investments as adviser and Foreside as distributor. Tidal supplies operations and trading infrastructure to specialist managers, so the edge sits with the SMART Wealth model rather than a legacy fund complex.`,
      `SMART Wealth is a specialist quantitative shop rather than a mega complex, so consolidated assets are modest and the strategy lives or dies on the model. Verify the latest Form ADV and ETF Facts for personnel, assets, and the exact selection methodology before sizing a position.`,
    ),
    outperfParas: [
      `Outperforms when <strong>earnings-growth leadership broadens</strong> and the market pays up for accelerating fundamentals, a growth environment where the model's highest-ranked names compound faster than the index.`,
      `Underperforms when leadership rotates to value or low volatility and concentrated growth derates, or in a choppy/sideways tape where a few stalled positions swamp the book; the favorable setup is a durable growth regime with healthy breadth, not a narrow melt-up.`,
    ],
    officialUrl: 'https://smartwayetfs.com/sgrt/',
    officialLabel: 'SmartWay ETFs (SGRT)',
  },

  garp: {
    yahooSymbol: 'GARP',
    hubCategoryId: 'factor-value',
    badge: 'Factor - Value',
    h1Title: 'GARP — iShares MSCI USA Quality GARP ETF',
    displayTicker: 'GARP',
    issuer: 'BlackRock iShares',
    inception: 'Jan 14, 2020',
    addedToSite: '2026-10-12',
    structure: 'US large/mid quality-growth-at-a-reasonable-price',
    mer: '0.15%',
    aum: '~$3.6B',
    pageTitle: 'GARP ETF — Alpha Stacking',
    description: 'iShares MSCI USA Quality GARP ETF (GARP): quality growth-at-a-reasonable-price U.S. equity sleeve.',
    contentFormat: 'html',
    lede:
      'GARP tracks the <strong>MSCI USA Quality GARP Select Index</strong>, screening U.S. large- and mid-caps for high quality and durable earnings growth, then tilting toward the names still trading at a reasonable valuation rather than the most expensive growth leaders.',
    strategyParas: [
      'The index scores the eligible universe on three axes: a quality score (return on equity, debt to equity, earnings variability), a growth score (forward and historical EPS and sales growth), and a value score (forward P/E, price to book, EV to operating cash flow). Securities are weighted by market cap combined with a tilt score built from those three factors, with issuer and sector caps to limit concentration.',
      'The screen structurally lands on richly valued growth sectors: technology alone runs above half the portfolio, with communication services and consumer cyclical rounding out the growth tilt. GARP is not a value fund in the traditional sense, it buys growth companies whose valuations have not fully detached from their fundamentals, which is a narrower and more concentrated bet than a broad quality or value index.',
    ],
    pedigreeParas: ped(
      `GARP is managed by BlackRock Fund Advisors on the iShares platform, the same index-replication infrastructure BlackRock runs across its core and factor ETF lineup. The MSCI USA Quality GARP Select Index methodology is MSCI's, so index construction, rebalancing, and factor definitions sit outside BlackRock's direct control, which is standard for iShares' factor suite.`,
      `BlackRock reported approximately $14.0 trillion in total assets under management at Dec. 31, 2025, making it the largest asset manager in the world. That scale gives GARP tight bid/ask spreads and deep primary-market liquidity even though the fund itself, at roughly $3.6B, is a mid-sized name within iShares' broader factor shelf.`,
    ),
    outperfParas: [
      'Outperforms when the market rewards <strong>durable earnings growth at a discount to the most expensive names</strong>, a growth environment where quality and valuation discipline both matter, letting the fund capture upside from technology and communication-services leadership without paying peak multiples for it.',
      'Underperforms when leadership rotates to small-cap, deep value, or low-volatility names, or when the highest-multiple growth stocks the index deliberately screens out keep outrunning everything else. Hostile tape: <strong>narrow multiple-expansion melt-up</strong>. Favorable tape: <strong>broad, fundamentals-driven growth leadership</strong>.',
    ],
    officialUrl: 'https://www.ishares.com/us/products/312212/ishares-msci-usa-quality-garp-etf',
    officialLabel: 'iShares (GARP)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'GARP is a quality growth-at-a-reasonable-price U.S. large/mid equity sleeve. The grade scores its return versus SPY for the equity risk it takes.'
        ),
      },
    },
  },

  sflo: {
    yahooSymbol: 'SFLO',
    hubCategoryId: 'factor-value',
    badge: 'Factor - Value',
    h1Title: 'SFLO — VictoryShares Small Cap Free Cash Flow ETF',
    displayTicker: 'SFLO',
    issuer: 'Victory Capital',
    inception: 'Dec 21, 2023',
    addedToSite: '2026-08-12',
    structure: 'US small-cap free-cash-flow factor',
    mer: '0.49%',
    aum: '~$481M',
    pageTitle: 'SFLO ETF — Alpha Stacking',
    description: 'VictoryShares Small Cap Free Cash Flow ETF (SFLO): small-cap cash-cows / FCF sleeve.',
    contentFormat: 'html',
    lede:
      'SFLO applies Victory\'s <strong>free-cash-flow yield</strong> screen to the small-cap universe, targeting profitable, cash-generative companies trading at a discount rather than the broad small-cap index\'s usual mix of speculative and unprofitable names.',
    strategyParas: [
      'The Victory U.S. Small Cap Free Cash Flow Index first applies profitability screens, then ranks the surviving universe on free-cash-flow yield, calculated as expected free cash flow (the average of trailing 12-month and forward 12-month FCF) divided by enterprise value, favoring names with the strongest yield that also show growth. The index rebalances and reconstitutes quarterly, with liquidity requirements built in to keep trading efficient.',
      'Small-cap FCF investing is a bet that cash conversion, not just accounting earnings, separates durable businesses from index deadweight. Because the screen is quantitative and quarterly, a sharp change in a holding\'s cash flow between rebalances will not be reflected until the next reconstitution.',
    ],
    pedigreeParas: ped(
      `SFLO is issued by Victory Capital under the VictoryShares brand, using the same free-cash-flow methodology as the firm's large-cap sibling VFLO, extended down into small caps where balance-sheet quality varies far more widely across constituents.`,
      `Victory Capital reported approximately $345.1 billion in total assets under management as of July 31, 2026. Victory operates as a multi-affiliate holding company with shared index governance and capital-markets infrastructure across its VictoryShares ETF lineup, giving a small-cap factor fund institutional-grade creation and redemption support.`,
    ),
    outperfParas: [
      'Outperforms when the market rewards <strong>profitable, cash-generative small caps</strong> over speculative or unprofitable ones, typically late-cycle or credit-tightening environments where balance-sheet quality and self-funded growth get repriced above story stocks.',
      'Underperforms in speculative small-cap rallies driven by low-quality, cash-burning names, or when rate cuts fuel a broad small-cap beta rally that does not discriminate on fundamentals; the favorable setup is a small-cap tape where quality and cash flow actually drive dispersion.',
    ],
    officialUrl: 'https://advisor.vcm.com/products/victoryshares-etfs/victoryshares-etfs-list/victoryshares-small-cap-free-cash-flow-etf',
    officialLabel: 'VictoryShares (SFLO)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'SFLO screens for profitable, cash-generative U.S. small caps by free-cash-flow yield. The grade scores its return versus SPY for the equity risk it takes.'
        ),
      },
    },
  },

  copy: {
    yahooSymbol: 'COPY',
    hubCategoryId: 'factor-value',
    badge: 'Factor - Value',
    h1Title: 'COPY — Tweedy, Browne Insider + Value ETF',
    displayTicker: 'COPY',
    issuer: 'Tweedy, Browne Company',
    inception: 'Dec 27, 2024',
    addedToSite: '2026-07-28',
    structure: 'Global deep-value equity with insider-buying overlay',
    mer: '0.80%',
    aum: '~$367M',
    pageTitle: 'COPY ETF — Alpha Stacking',
    description: 'Tweedy, Browne Insider + Value ETF (COPY): global deep-value stock selection filtered for corporate insider buying and share buybacks.',
    contentFormat: 'html',
    lede:
      'COPY combines <strong>Benjamin Graham-style deep value</strong> screens with a signal most quant funds ignore: whether the people running the company are buying its stock with their own money.',
    strategyParas: [
      'The fund screens global equities on balance sheet and income statement value criteria, then filters that universe for corporate events that historically precede outperformance: insider purchases, particularly from chairmen and officer-directors, and active share buybacks. The premise is that insiders and boards spending real money on their own stock are a more credible undervaluation signal than a price-to-book screen alone.',
      'COPY is fully transparent and actively managed, avoiding mega-cap technology names that dominate cap-weighted indexes. Because insider-buying windows are episodic and value baskets can lag during momentum-led markets, the portfolio composition shifts as new insider activity and buyback announcements surface rather than on a fixed rebalance calendar.',
    ],
    pedigreeParas: ped(
      `Tweedy, Browne has practiced value investing since 1920 and traces its intellectual lineage directly to Benjamin Graham, who was a client and collaborator of the firm decades before "value investing" was a category. Managing directors Roger de Bree, Jay Hill, Thomas Shrager, and John Spears run COPY, applying the same balance-sheet-first discipline the firm has used across its mutual funds for over 40 years.`,
      `The firm managed approximately $7.1B in discretionary client assets as of Dec. 31, 2025, down from over $12B in 2022 as value strategies broadly saw outflows during the growth-led market. COPY, launched December 2024, is Tweedy Browne's first ETF and a bet that its research process translates to a transparent, actively managed wrapper.`,
    ),
    outperfParas: [
      'Outperforms when value leadership broadens and cheap, cash-generative companies rerate, especially when that rotation is confirmed by a pickup in insider buying and buyback activity, a signal that tends to cluster near market bottoms and sector-specific dislocations rather than at valuation peaks.',
      'Underperforms during narrow, momentum-led melt-ups concentrated in mega-cap growth, where cheap statistically does not mean cheap for a reason and the fund\'s avoidance of the largest index names creates a persistent headwind versus cap-weighted benchmarks.',
    ],
    officialUrl: 'https://www.tweedyetfs.com/etf-overview/',
    officialLabel: 'Tweedy, Browne ETFs (COPY)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'COPY is a global deep-value equity sleeve filtered for insider buying and buybacks. The grade scores this stock-selection process versus a broad benchmark after costs.'
        ),
      },
    },
  },

  emeq: {
    yahooSymbol: 'EMEQ',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'EMEQ — Nomura Focused Emerging Markets Equity ETF',
    displayTicker: 'EMEQ',
    issuer: 'Nomura Asset Management USA',
    inception: 'Sep 2024',
    addedToSite: '2026-06-16',
    structure: 'Active emerging-markets equity',
    mer: '0.86%',
    aum: 'see ETF Facts',
    pageTitle: 'EMEQ ETF — Alpha Stacking',
    description: 'Nomura Focused Emerging Markets Equity ETF (EMEQ): active emerging-markets equity.',
    contentFormat: 'html',
    lede:
      `EMEQ is the Nomura Focused Emerging Markets Equity ETF: an actively managed, high-conviction book that buys emerging-markets companies with durable competitive advantages (economic moats) at reasonable valuations, run as a focused all-cap portfolio rather than an EM index, with room for large single-country weights including China.`,
    strategyParas: [
      `The factor is <strong>competitive advantage</strong>: the team builds the book bottom-up, hunting companies with durable economic moats priced below fair value on discounted cash flow, replacement cost, and multiples. The result is a focused, non-diversified portfolio that can differ sharply from broad EM indexes in country, sector, and single-name weights.`,
      `Concentration cuts both ways: a few positions or one country can drive returns, and EM liquidity, currency, and governance risk all apply. The fund charges 0.86%; read the ETF Facts and semiannual reports for current China exposure and sector tilts.`,
    ],
    pedigreeParas: ped(
      `EMEQ is advised by Nomura Asset Management USA on the Nomura ETF Trust, with Delaware Management Company in the structure. The fund and trust were rebranded from Macquarie to Nomura effective December 2025 after Nomura acquired Macquarie's U.S. public asset-management business; the emerging-markets team carries over the prior Macquarie fundamental process and sits inside Nomura's large global asset-management group.`,
      `Versus a passive EM index fund, EMEQ is a manager-skill bet: the edge rests on moat-focused stock selection and valuation discipline holding up across volatile EM cycles. Check the Nomura product page and ETF Facts for current holdings, personnel, and assets before allocating.`,
    ),
    outperfParas: [
      `Outperforms when <strong>active selection is rewarded</strong> in emerging markets: dispersion is high, fundamentals separate winners from index deadweight, and durable-moat names rerate, often a growth environment for EM with stable or weakening dollar funding.`,
      `Underperforms when EM trades as one passive risk asset, when a large country or single-name bet moves against the book, or when a strong dollar and tightening liquidity hit the whole complex; the favorable backdrop is selective, fundamentally driven EM leadership with orderly currency markets.`,
    ],
    officialUrl: 'https://nomuraassetmanagement.com/investments/etf/nomura-focused-emerging-markets-equity-etf',
    officialLabel: 'Nomura Asset Management (EMEQ)',
  },

  cta: {
    yahooSymbol: 'CTA',
    hubCategoryId: 'managed-futures',
    badge: 'Managed futures',
    h1Title: 'CTA — Simplify Managed Futures Strategy ETF',
    displayTicker: 'CTA',
    issuer: 'Simplify Asset Management',
    inception: 'Mar 7, 2022',
    addedToSite: '2026-04-17',
    structure: 'Systematic managed-futures',
    mer: '0.75%',
    aum: '~$150M',
    pageTitle: 'CTA ETF — Alpha Stacking',
    description: 'Simplify Managed Futures Strategy ETF (CTA).',
    contentFormat: 'html',
    lede:
      'CTA delivers a systematic managed-futures sleeve (Altis models) across equities, rates, commodities, and FX—low correlation to equity beta.',
    strategyParas: [
      'Simplify licenses Altis Partners’ systematic managed-futures signals. The sleeve can be long or short futures across asset classes with volatility-aware sizing.',
      'Because exposure is model-driven, headline beta can flip sign quarter to quarter. Comparing CTA to equity index correlation over full cycles gives a more useful picture than one trending macro year.',
    ],
    pedigreeParas: ped(
      `Simplify built its brand on convexity and hedged equity ETFs before expanding into pure CTA sleeves; the firm markets complexity with unusually clear options diagrams—CTA inherits that education-first distribution style.`,
      `Simplify’s complex is commonly quoted in the mid-single-digit billions USD—large enough for serious prime brokerage relationships but still nimble versus integrated banks.`,
      SIMPLIFY_PEDIGREE_CAUTION,
    ),
    outperfParas: [
      'Outperforms when <strong>macro variables persist</strong>: directional rates, sustained dollar moves, or commodity curves that trend long enough for models to load size.',
      'Underperforms in <strong>choppy, range-bound markets</strong> and after sharp reversals that stop out trends; favorable tape is macro persistence with liquid futures, not every equity correction.',
    ],
    officialUrl:
      'https://www.simplify.us/etfs/cta-simplify-managed-futures-strategy-etf',
    officialLabel: 'Simplify (CTA)',
  },

  dbmf: {
    yahooSymbol: 'DBMF',
    hubCategoryId: 'managed-futures',
    badge: 'Managed futures',
    h1Title: 'DBMF — iMGP DBi Managed Futures Strategy ETF',
    displayTicker: 'DBMF',
    issuer: 'iMGP / DBi',
    inception: 'May 7, 2019',
    addedToSite: '2026-04-17',
    structure: 'Managed-futures replication',
    mer: '0.85%',
    aum: '~$1.1B',
    pageTitle: 'DBMF ETF — Alpha Stacking',
    description: 'iMGP DBi Managed Futures Strategy ETF (DBMF): CTA replication via listed futures. How it works, what tape it earns in, and its role in an alpha stacking portfolio.',
    contentFormat: 'html',
    lede:
      'DBMF replicates the aggregate positioning of large managed-futures hedge funds in a listed ETF wrapper, using daily futures disclosures to reverse-engineer what the CTA universe is holding.',
    strategyParas: [
      `Managed futures funds trend-follow across equities, bonds, currencies, and commodities simultaneously. DBMF captures this by inferring what the largest CTA hedge funds are positioned in, then running a liquid futures portfolio to match it. You're not paying for any single manager's alpha — you're getting the aggregate direction of the CTA industry at lower cost than accessing those funds directly.`,
      'The trade-off is replication lag. When the CTA universe pivots — entering or exiting a trend — DBMF rebalances on a slightly different clock. In fast-moving markets this gap can matter; in sustained, slowly developing trends (which are the best environment for managed futures anyway), it matters less.',
    ],
    pedigreeParas: ped(
      `iMGP is a multi-boutique platform that packages specialist managers for mutual fund and ETF channels; DBi’s managed-futures research team sits inside that ecosystem with a published intellectual history on CTA replication.`,
      `Platform AUM is mid-market versus global banks, but DBMF’s ~$1.1B sleeve is one of the larger listed CTA proxies—liquidity and roll execution are materially better than sub-$50M peers.`,
    ),
    outperfParas: [
      'Outperforms in <strong>sustained, directional macro moves</strong> (rising rates, falling equities in a clear bear market, a persistent dollar trend) where the large CTA funds are clearly positioned and the trends last long enough for DBMF to track them. 2022 is the benchmark case: equity and bond markets both trended sharply, managed futures earned across the board, and DBMF captured most of that.',
      'Underperforms in <strong>choppy, range-bound markets</strong> where price moves reverse quickly before trends can develop. It also gives back gains when an established trend reverses sharply. Managed futures are trend-followers, not trend-predictors; they exit after the trend has broken. In a sideways equity market where nothing is trending, this sleeve is likely flat-to-negative.',
    ],
    officialUrl:
      'https://www.imgp.com/us/fund/us53700t8273-imgp-dbi-managed-futures-strategy-etf/',
    officialLabel: 'iMGP / DBi (DBMF)',
  },

  kmlm: {
    yahooSymbol: 'KMLM',
    hubCategoryId: 'managed-futures',
    badge: 'Managed futures',
    h1Title: 'KMLM — KraneShares Mount Lucas Managed Futures Index Strategy ETF',
    displayTicker: 'KMLM',
    issuer: 'KraneShares',
    inception: 'Dec 1, 2020',
    addedToSite: '2026-04-17',
    structure: 'Rules-based managed-futures trend',
    mer: '~0.90%',
    aum: '~$400M',
    pageTitle: 'KMLM ETF — Alpha Stacking',
    description: 'KraneShares Mount Lucas Managed Futures Index Strategy ETF (KMLM).',
    contentFormat: 'html',
    lede:
      'KMLM tracks the KFA MLM Index—a Mount Lucas–designed, rules-based trend program implemented with liquid futures across commodities, currencies, and global bonds (with materially less reliance on equity index futures than many equity-heavy CTAs).',
    strategyParas: [
      'KMLM tracks roughly two dozen futures markets across three sleeves: commodities, currencies, and global bonds. Volatility-aware weights and equal-risk contributions set the sizing. Signals are time-series momentum, so the fund can be long or short individual markets as trends evolve.',
      'Futures rolls, margin, and exchange limits are the central implementation factors. Rebalance cadence and risk caps are detailed in Krane’s methodology documents.',
    ],
    pedigreeParas: ped(
      `Krane Funds Advisors lists the ETF and handles U.S. distribution; Mount Lucas Management LP is the index architect behind the KFA MLM Index. Mount Lucas has run systematic futures research since the 1980s and focuses on transparent, exchange-traded implementation of trend and macro premia rather than opaque hedge-fund share classes.`,
      `KraneShares’ U.S.-listed ETF complex is typically quoted in the high single-digit billions USD in sponsor league tables (order of magnitude)—large enough for institutional trading infrastructure but still a specialist versus integrated mega banks.`
    ),
    outperfParas: [
      'Outperforms when <strong>macro trends persist for months</strong> across FX, commodities, and rates, think sustained dollar moves, energy curves, or directional bond markets, while equities chop sideways. That is the classic “CTA diversification” window this sleeve is built for.',
      'Underperforms in <strong>fast mean-reversion</strong>, liquidity shocks that invert futures curves, or synchronized risk-off can still punish trend systems after fees, favorable environments are those where trends are clean enough that implementation costs stay small relative to signal strength.',
    ],
    officialUrl: 'https://www.kraneshares.com/kmlm',
    officialLabel: 'KraneShares (KMLM)',
  },

  gatr: {
    yahooSymbol: 'GATR',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'GATR - Gator Capital Long/Short ETF',
    displayTicker: 'GATR',
    issuer: 'Gator Capital Management',
    inception: 'Dec 14, 2026',
    addedToSite: '2026-12-24',
    structure: 'Active small- and mid-cap long/short equity',
    mer: '3.00% gross',
    aum: 'See issuer',
    pageTitle: 'GATR ETF - Alpha Stacking',
    description:
      'Gator Capital Long/Short ETF (GATR) runs a net-long small- and mid-cap equity book with single-name shorts. Its predecessor mutual fund traded as GATRX.',
    contentFormat: 'html',
    lede:
      'GATR is a <strong>long/short equity ETF</strong> that runs a <strong>net-long small- and mid-cap book</strong> with a tilt toward financials. The managers use individual shorts to express downside views.',
    strategyParas: [
      'Bottom-up research drives both books. The fund typically owns 40–60 longs with favorable upside relative to downside and shorts 20–40 names with identifiable business headwinds. Net exposure moves with the opportunities the managers find.',
      '<strong>Financials and real estate</strong> can account for a substantial share of the portfolio. Credit losses, funding costs, and regulation can drive several positions at once. Dividends paid on short positions and financing costs also affect realized returns.',
    ],
    pedigreeParas: ped(
      '<strong>Gator Capital Management</strong> advised the predecessor mutual fund and continues to advise the ETF. Derek Pilecki has managed the strategy since November 2017, and Christopher Pilecki joined as co-manager in May 2018.',
      'The predecessor mutual fund began in 1992. It traded as COAGX before changing its ticker to GATRX in 2025. It converted to GATR, which began trading on NYSE Arca on December 14, 2026.'
    ),
    outperfParas: [
      'Favorable tape: <strong>small- and mid-cap stock selection pays</strong> as improving lenders rerate and shorts with deteriorating fundamentals lag.',
      'Hostile tape: <strong>small- and mid-cap stock selection gets swamped</strong> as a broad credit shock hits the long book or a sharp relief rally squeezes the shorts.',
    ],
    chartHeadingLabel: 'GATR and predecessor total return',
    belowChart:
      'Before December 14, 2026, the chart uses adjusted prices from GATRX, the predecessor mutual fund formerly called COAGX. GATR ETF trading history takes over from the first available listed close. The two series are rebased at the handoff.',
    officialUrl: 'https://gatoretf.com/',
    officialLabel: 'Gator Capital (GATR)',
    sources: [
      {
        label: 'SEC summary prospectus (GATR)',
        url: 'https://www.sec.gov/Archives/edgar/data/2149674/000158064226007950/gator-clsf_sumpro.htm',
      },
      {
        label: 'Gator Capital mutual fund conversion announcement',
        url: 'https://blog.gatorcapital.com/news/gator-capital-management-completesconversion-of-long/',
      },
    ],
  },

  mema: {
    yahooSymbol: 'MEMA',
    betaBenchmarkSymbol: 'EEM',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'MEMA — Man Active Emerging Markets Alternative ETF',
    displayTicker: 'MEMA',
    issuer: 'Man Group',
    inception: 'Dec 16, 2025',
    addedToSite: '2026-05-01',
    structure: 'Active emerging-markets long/short equity',
    mer: '0.85%',
    aum: '~$10M',
    pageTitle: 'MEMA ETF — Alpha Stacking',
    description:
      'Man Active Emerging Markets Alternative ETF (MEMA): active EM long/short equity combining systematic signals with discretionary portfolio management.',
    contentFormat: 'html',
    lede:
      'MEMA is Man Group’s actively managed emerging-markets long/short equity ETF: the portfolio can hold both longs and shorts across EM issuers, aiming to compound stock-selection alpha with lower market dependence than a plain long-only EM index sleeve.',
    strategyParas: [
      'MEMA blends quantitative screening with manager discretion, then expresses views through long and short positions in emerging-markets equities and equity-related instruments. Net exposure can move as risk and opportunity sets change.',
      'Implementation matters more than headline theme: short borrow costs, liquidity in local EM listings, and position sizing can dominate realized returns in stress windows. Net and gross exposure can drift; the monthly holdings file is more informative than the marketing summary.',
    ],
    pedigreeParas: ped(
      `Man Group is a long-standing listed alternatives manager with institutional roots in quantitative and discretionary investing; MEMA extends that research platform into an ETF wrapper for investors who want emerging-markets long/short exposure without a hedge-fund lockup.`,
      `The ETF itself is still early in lifecycle and relatively small by AUM, so trading implementation and capacity management deserve attention alongside pure alpha claims—use limit orders and confirm current liquidity before sizing.`
    ),
    outperfParas: [
      'Outperforms when <strong>EM country and sector dispersion</strong> is wide and persistent, windows where security selection and relative-value shorts can add return independent of broad EM index direction.',
      'Underperforms when <strong>correlations across EM jump to one factor</strong> and <strong>short squeezes</strong> or crowded shorts punish the book.',
    ],
    officialUrl: 'https://www.man.com/products/man-active-emerging-markets-alternative-etf',
    officialLabel: 'Man Group (MEMA)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'MEMA runs a net-long emerging-markets equity book. The capital grade scores that equity sleeve versus its benchmark after fees.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'Alpha comes from long/short security selection and net/gross exposure management inside emerging-markets equities.'
        ),
      },
    },
  },

  clse: {
    yahooSymbol: 'CLSE',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'CLSE — Convergence Long/Short Equity ETF',
    displayTicker: 'CLSE',
    issuer: 'Convergence Investment Partners',
    inception: 'Dec 2009 (strategy); listed Feb 2022',
    addedToSite: '2026-04-17',
    structure: 'Active long/short US equity',
    mer: '~1.52%',
    aum: '~$28M',
    pageTitle: 'CLSE ETF — Alpha Stacking',
    description:
      'Convergence Long/Short Equity ETF (CLSE): net-long U.S. long/short equity. Strategy, manager, when it earns, and its role in an alpha stacking portfolio.',
    contentFormat: 'html',
    lede:
      'CLSE is a net-long U.S. equity fund that goes long businesses Convergence expects to outperform and short businesses it expects to deteriorate — returns depend on individual stock selection, not on which way the market moves.',
    strategyParas: [
      'The fund uses a combination of quantitative signals and fundamental analysis: rules-based models for timing and risk sizing, overlaid with manager judgment on business quality and balance-sheet risk. The long book targets fundamentally resilient companies; the short book targets deteriorating ones. The net exposure is long-biased — this is not a market-neutral fund.',
      'Shorting has real costs: borrow fees, dividend pass-through on short positions, and margin interest. These show up in the expense ratio and in the spread between the fund\'s performance and a simple long-only benchmark. In short squeezes or rate spikes, the short book can hurt even if the long book is right on fundamentals.',
    ],
    pedigreeParas: ped(
      `Convergence Investment Partners runs the strategy out of Florida with a long institutional pedigree in long/short equity; the ETF is the same strategy packaged for exchange liquidity, with published fact sheets, investor guides, and quarterly holdings downloads on investcip.com rather than a bare ticker stub.`,
      `Listed AUM is boutique versus mega issuers—expect wider median bid/ask and more days away from NAV than SPY-class funds—so implementation (limit orders, patience around rebalances) matters as much as the underlying stock calls.`,
    ),
    outperfParas: [
      'Outperforms when <strong>stocks diverge</strong> from each other, when good companies beat bad ones regardless of what the index does. Active stock dispersion environments, where earnings quality and balance-sheet differences drive divergence between longs and shorts, are the favorable tape. CLSE can compound in the <strong>choppy/sideways</strong> environment, in flat or directionless markets that kill pure index strategies.',
      'Underperforms when <strong>everything correlates to 1.0</strong>: a sharp macro-driven risk-off collapses the spread between long and short legs, and a short squeeze can hurt the short book independent of fundamentals. It also needs time, months or years for stock calls to play out, and underperforms in momentum-driven markets where cheap valuation is irrelevant. Favorable: <strong>choppy/sideways</strong> environment (wide stock dispersion, sideways or directionless index). Hostile: synchronized macro risk-off.',
    ],
    officialUrl: 'https://www.investcip.com/etfstrategies.html',
    officialLabel: 'Convergence Investment Partners (CLSE)',
  },

  vamo: {
    yahooSymbol: 'VAMO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'VAMO - Cambria Value and Momentum ETF',
    displayTicker: 'VAMO',
    issuer: 'Cambria Investment Management',
    inception: 'Sep 8, 2015',
    addedToSite: '2026-05-22',
    structure: 'Active tactical long/short US equity',
    mer: '0.65%',
    aum: '~$83M',
    pageTitle: 'VAMO ETF - Alpha Stacking',
    description:
      'Cambria Value and Momentum ETF (VAMO): quantitative U.S. equity fund combining value and momentum factor selection with systematic tactical hedging via S&P 500 futures.',
    contentFormat: 'html',
    lede:
      'VAMO is a quantitative long U.S. equity fund combining value and momentum signals to select roughly 100 holdings, with a systematic overlay that can hedge up to 100% of the long book with S&P 500 futures when markets look expensive or trend turns negative.',
    strategyParas: [
      'VAMO screens U.S. equities above $200M market cap, ranking candidates on long-term value metrics (price relative to fundamentals, typically over five to ten years) and near-term relative momentum (typically less than one year). The top roughly 100 names enter the long book; the portfolio rebalances monthly. The factor pairing is intentional: value finds underpriced candidates while momentum filters out names still in a price downtrend.',
      'Tactical hedging runs as a separate weekly process: Cambria\'s rules assess market valuation and price trend, then scale a short S&amp;P 500 futures position from 0% to up to 100% of the long book. When both signals are unfavorable the fund can be near market-neutral. Futures roll, carry, and implementation costs for the hedge layer on top of the published 0.65% expense ratio and show up in the spread versus a plain equity benchmark.',
    ],
    pedigreeParas: ped(
      `Mebane T. Faber (co-founder and CIO) and Jonathan Keetz (President) have managed VAMO since its September 2015 launch through Cambria Investment Management, a Los Angeles-based independent registered investment adviser. Faber is widely cited in factor investing, global asset allocation, and shareholder yield research; Keetz focuses on portfolio management and operations.`,
      `Cambria managed approximately $4.1 billion across its nineteen-ETF platform as of May 2026, a focused scale relative to index giants. The firm concentrates on evidence-based, rules-driven strategies across shareholder yield, value, trend, and multi-factor equity, applying the same systematic discipline across VAMO and its broader product set.`,
    ),
    outperfParas: [
      'Outperforms when <strong>value stocks re-rate with momentum confirmation</strong>: cheap, fundamentally sound companies begin to outperform the index just as near-term relative strength turns constructive. Periods where earnings quality and balance-sheet discipline drive dispersion between sectors are the favorable tape; both the stock selection and the unhedged net-long position earn simultaneously.',
      'Underperforms in extended <strong>growth-driven momentum markets</strong> where a small number of high-multiple names drive index returns and the value screen systematically avoids them. The tactical hedge introduces timing risk: a rapid recovery within a weekly rebalance cycle can generate drag even when the signal fires correctly. The constructive flip is that wide valuation spreads and deteriorating breadth eventually produce the conditions where VAMO\'s systematic rules activate most cleanly.',
    ],
    officialUrl: 'https://www.cambriafunds.com/vamo',
    officialLabel: 'Cambria Funds (VAMO)',
  },

  wtls: {
    yahooSymbol: 'WTLS',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'WTLS - WisdomTree Efficient Long/Short U.S. Equity Fund',
    displayTicker: 'WTLS',
    issuer: 'WisdomTree',
    inception: 'Jan 22, 2026',
    addedToSite: '2026-05-24',
    structure: 'Capital-efficient long/short US equity',
    mer: '0.88%',
    aum: '~$12M',
    pageTitle: 'WTLS ETF - Alpha Stacking',
    description:
      'WisdomTree Efficient Long/Short U.S. Equity Fund (WTLS): capital-efficient 90% U.S. equity plus 90% ML-driven long/short overlay in one wrapper.',
    contentFormat: 'html',
    lede:
      '<strong>WTLS</strong> pairs broad U.S. large-cap equity with a machine-learning-driven long/short overlay in a single capital-efficient wrapper, targeting incremental return above benchmark without requiring investors to reduce existing equity exposure.',
    strategyParas: [
      'The fund runs two strategies simultaneously on the same capital base. The first is a long-only broad U.S. large-cap equity book, designed to track general market participation. The second is an active long/short overlay: machine learning models developed by <strong>AlphaBeta Investment Indices Ltd.</strong> score U.S. securities on predicted return and risk, generating a long book of favored names and a short book of unfavored ones. The combined notional is approximately 180%, funded from one dollar of capital.',
      'Because the L/S overlay is ML-driven and rebalances with model output, turnover and position concentration can shift materially quarter to quarter. Borrow costs, dividend pass-through on short positions, and financing on the incremental notional all flow through returns on top of the 0.88% expense ratio. The fund launched in January 2026 so live track record is short; the AlphaBeta models are trained on historical data, which introduces backtest-to-live risk.',
    ],
    pedigreeParas: ped(
      `WisdomTree is a New York-based ETF sponsor and asset manager with approximately $100 billion in global AUM across factor equity, fixed income, and capital-efficient ETFs; WTLS extends its capital-efficient suite, which already includes NTSX, NTSD, GDE, and GDT, into the long/short equity space. The model provider is AlphaBeta Investment Indices Ltd., a specialist quantitative research firm; WisdomTree holds a minority stake in AlphaBeta ETF Ltd., AlphaBeta's operating entity, aligning incentives between sponsor and model developer.`,
      `AlphaBeta's machine learning framework applies supervised models trained on historical price, fundamental, and risk data to predict relative stock returns across the U.S. large-cap universe. The same team and model infrastructure drive both the long and short selection, which differs from multi-manager structures where long and short books run independently.`
    ),
    outperfParas: [
      'Outperforms when <strong>U.S. large-cap stock dispersion is wide</strong> and ML return predictions align with market outcomes: periods where earnings quality, balance-sheet strength, and factor spreads drive meaningful divergence between longs and shorts. The capital-efficient structure means the overlay can add incremental return above the equity benchmark without requiring portfolio reallocation, a clean fit for investors already long U.S. equities who want to layer on a systematic alpha sleeve.',
      'Underperforms in <strong>macro-driven correlated selloffs</strong> where all large-cap names move together and short selection is overwhelmed by index-level moves, or in short-squeeze episodes where borrowed names gap higher against the thesis. The favorable tape is a <strong>choppy/sideways environment</strong> with high cross-sectional dispersion and stable securities lending conditions, not synchronized risk-off episodes where factor spreads compress to zero.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/wtls',
    officialLabel: 'WisdomTree (WTLS)',
  },

  orr: {
    yahooSymbol: 'ORR',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'ORR — Militia Long/Short Equity ETF',
    displayTicker: 'ORR',
    issuer: 'Militia Investments',
    inception: 'Jan 2025',
    addedToSite: '2026-04-17',
    structure: 'Active global long/short equity',
    mer: '~1.30%',
    aum: '~$22M',
    pageTitle: 'ORR ETF — Alpha Stacking',
    description:
      'Militia Long/Short Equity ETF (ORR): actively managed, higher-turnover fundamental long/short global equity—David Orr’s team runs the same style as Militia’s hedge-fund complex inside a Nasdaq-listed wrapper.',
    contentFormat: 'html',
    lede:
      'ORR is Militia’s global long/short equity ETF: higher-turnover, fundamental stock selection across regions—longs in mispriced franchises, shorts funding pairs and hedges—with capital appreciation as the objective rather than tracking an index.',
    strategyParas: [
      'Under normal circumstances the fund invests the bulk of assets in equities and equity ETFs, mixing single names with baskets where it improves liquidity or express a macro view. Turnover is intentionally high versus closet-index funds, so each month’s schedule of investments is more informative than stale marketing blurbs.',
      'Because shorts are economically large, published expense ratios can look eye-watering next to plain equity ETFs: dividend pass-through on borrowed stock and financing costs flow through the expense line even when management fees are mid-single digits—read the “adjusted” fee disclosure and compare net-of-financing performance to peers, not just the headline ratio.',
    ],
    pedigreeParas: ped(
      `Militia is led by founder and CIO David Orr, who also runs a long/short global hedge-fund complex; ORR is the ETF share class of that intellectual property, distributed with operational plumbing typical of advisor-focused ETF launches (compliance docs, shareholder reports, and a dedicated militiaetf.com landing page).`,
      `The franchise is boutique by design—capacity, borrow relationships, and PM continuity matter more than brand marketing—verify Form ADV assets, personnel, and prime-broker lineup alongside live AUM on the sponsor site before sizing.`,
    ),
    outperfParas: [
      'Outperforms when <strong>global leadership diverges</strong> that stock-specific shorts pay for themselves: Japan quality vs. U.S. megacap, EM airports vs. domestic REITs, or thematic unwinds where fundamentals and positioning disagree for months, not days.',
      'Underperforms in macro <strong>risk-on/risk-off</strong> tapes that crush dispersion, or when <strong>short squeezes</strong> lift borrowed names against the thesis. The constructive case is wide cross-regional earnings revision gaps with orderly securities lending, not synchronized liquidity shocks where every book correlates to one factor.',
    ],
    officialUrl: 'https://militiaetf.com/',
    officialLabel: 'Militia Long/Short Equity ETF (ORR)',
  },

  gmix: {
    yahooSymbol: 'GMIX',
    hubCategoryId: 'global-macro',
    badge: 'Global macro',
    h1Title: 'GMIX - iShares Macro AlphaBeta Active ETF',
    displayTicker: 'GMIX',
    issuer: 'BlackRock / iShares',
    inception: 'Nov 17, 2026',
    addedToSite: '2026-12-24',
    structure: 'U.S. large-cap equity and tactical global macro, benchmarked to the S&P 500',
    mer: '0.85%',
    aum: '~$44.5M',
    pageTitle: 'GMIX ETF | iShares Macro AlphaBeta Active ETF',
    description:
      'GMIX pairs U.S. large-cap equity exposure with a global macro strategy. See how stocks and index futures combine to deliver roughly 100% equity exposure.',
    contentFormat: 'html',
    lede:
      'GMIX combines <strong>global macro</strong> with <strong>roughly 100% U.S. equity exposure</strong>. The S&P 500 is the benchmark. BlackRock can vary the exposure as markets change.',
    strategyParas: [
      'On December 23, 2026, GMIX held stocks worth 80.2% of net assets, plus long S&P 500 futures with 25.2% notional exposure and a 5.1% short in Nasdaq-100 futures. Those positions netted to <strong>100.3% of fund assets</strong>. The Nasdaq short changes the sector mix and can lag the S&P 500 when technology leads.',
      'The equity sleeve targets U.S. large-cap returns over a business cycle. The macro team takes long and short positions across global equities, bonds, currencies, and commodities. Futures and swaps let the team express those views while holding cash for collateral.',
      'A trade that favors one country’s bonds over another’s can earn a return even if both markets fall, provided the long side loses less than the short side. The risk is that the macro book adds to equity beta just as stocks sell off. The prospectus gives the managers discretion over the allocation to each sleeve.',
    ],
    pedigreeParas: ped(
      '<strong>BlackRock Fund Advisors</strong> oversees GMIX. Philip Green, Thomas Becker, Michael Pensky, and Richard Murrall manage the portfolio. BlackRock’s Global Tactical Asset Allocation team has more than 15 years of macro investing experience.',
      'The macro sleeve draws on the approach behind BlackRock Tactical Opportunities Fund (PBAIX). GMIX began trading on November 18, 2026. Its chart starts with the ETF’s own trading history.'
    ),
    outperfParas: [
      'Favorable tape: <strong>diverging policy cycles</strong> give the macro team room to profit from differences in rates and currencies while U.S. stocks advance.',
      'Hostile tape: <strong>converging policy cycles</strong> can unwind those relative trades. A simultaneous equity selloff can turn losses in both sleeves into a deeper drawdown.',
    ],
    monthlyGradeRecompute: false,
    useSimilarEtfProxy: false,
    officialUrl: 'https://www.ishares.com/us/products/354518/ishares-macro-alphabeta-active-etf-gmix',
    officialLabel: 'iShares (GMIX)',
    sources: [
      {
        label: 'iShares GMIX holdings (CSV)',
        url: 'https://www.ishares.com/us/products/354518/ishares-macro-alphabeta-active-etf-gmix/latest-holdings.csv',
      },
      {
        label: 'GMIX summary prospectus',
        url: 'https://www.sec.gov/Archives/edgar/data/1761055/000119312526426804/d10505d497k.htm',
      },
      {
        label: 'BlackRock portfolio strategy brief',
        url: 'https://www.ishares.com/us/literature/product-brief/gmix-ishares-macro-alphabeta.pdf',
      },
    ],
  },

  asgm: {
    yahooSymbol: 'ASGM',
    hubCategoryId: 'global-macro',
    badge: 'Global macro',
    h1Title: 'ASGM — Virtus AlphaSimplex Global Macro ETF',
    displayTicker: 'ASGM',
    issuer: 'Virtus / AlphaSimplex',
    inception: 'Aug 4, 2025',
    addedToSite: '2026-04-17',
    structure: 'Systematic global macro',
    capitalBucketExposurePct: 50,
    alphaBucketExposurePct: 100,
    mer: '0.86%',
    aum: '~$210M',
    pageTitle: 'ASGM ETF — Alpha Stacking',
    description:
      'Virtus AlphaSimplex Global Macro ETF (ASGM): systematic global macro sleeve that pairs dedicated equity risk with futures across rates, FX, and commodities—Virtus lists AlphaSimplex as sub-adviser.',
    contentFormat: 'html',
    lede:
      'ASGM packages AlphaSimplex’s research-driven global macro sleeve inside Virtus’s ETF shelf: a strategic equity sleeve plus systematic futures across rates, currencies, and commodities, so macro risk can rotate without loading everything on a single equity factor.',
    strategyParas: [
      'ASGM uses adaptive risk budgeting layered on trend and macro signals. Gross exposure expands and contracts with volatility targeting, so headline beta in any given month can look very different from a 60/40 proxy. Futures implementation, roll timing, and margin are central to understanding sleeve interaction.',
      'Because the process is model-driven, the failure mode is environment shift: models optimized on long histories can lag abrupt policy reversals or liquidity shocks. Stress tests against 2020 and 2022-style months matter more than a single backtested decade.',
    ],
    pedigreeParas: ped(
      `AlphaSimplex spun out of MIT-linked quantitative finance (Andrew Lo’s research ecosystem) before becoming Virtus’s systematic macro affiliate—its edge is published methodology, peer-reviewed roots, and institutional risk systems rather than discretionary macro “stories.”`,
      `Virtus Investment Partners is a public multi-boutique manager with consolidated assets in the tens of billions of dollars per SEC filings—large enough for prime brokerage and swap infrastructure, while ASGM remains a specialist ETF for investors who want macro convexity alongside listed equity beta.`,
    ),
    outperfParas: [
      'Outperforms when <strong>macro variables diverge</strong>: dollar trends vs. EM, curve steepeners vs. equities, or commodity shocks that hit sectors unevenly, windows where futures sleeves earn while an equity core still participates in carry.',
      'Underperforms in <strong>whipsaw tape</strong> where signals flip monthly; favorable environments are persistent trends with liquid curves, not single-meeting Fed reversals where every asset reprices in one session.',
    ],
    officialUrl: 'https://www.virtus.com/products/virtus-alphasimplex-global-macro-etf',
    officialLabel: 'Virtus (ASGM)',
  },

  mrgr: {
    yahooSymbol: 'MRGR',
    hubCategoryId: 'arbitrage',
    badge: 'Arbitrage',
    h1Title: 'MRGR — ProShares Merger ETF',
    displayTicker: 'MRGR',
    issuer: 'ProShares',
    inception: 'Dec 2012',
    addedToSite: '2026-04-17',
    structure: 'Merger arbitrage',
    mer: '0.75%',
    aum: '~$16M',
    pageTitle: 'MRGR ETF — Alpha Stacking',
    description: 'ProShares Merger ETF (MRGR): rules-based merger arbitrage via the S&P Merger Arbitrage Index. How deal-spread harvesting works and when it earns.',
    contentFormat: 'html',
    lede:
      'MRGR tracks the S&P Merger Arbitrage Index, which owns stocks of announced acquisition targets at their current trading price and hedges acquirer exposure — capturing the spread between where deals trade and the announced deal price.',
    strategyParas: [
      'When a company announces it will acquire another at $50 per share and the target trades at $48, that $2 spread is what merger arbitrage captures. The fund holds a basket of these announced-deal positions across the current M&A calendar. The spread exists because deal completion takes time and there is always a chance the deal falls through — you are being paid to warehouse that completion risk.',
      'The economics are driven by deal spreads and financing costs, not by equity beta. Net exposure to the broad market is low by design: the fund is long the target (which trades near the deal price regardless of market direction) and hedges the acquirer. The main risks are deal breaks, regulatory blocks, and acquirer repricing.',
    ],
    pedigreeParas: PROSHARES_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when <strong>deals close on schedule</strong>: active M&A calendars, friendly transactions where regulatory approval is likely, and calm financing markets. Returns are tied to deal completion rather than equity direction, so can earn in flat or declining markets.',
      'Underperforms when <strong>deals break or get blocked</strong>: an antitrust challenge that kills a deal, or a sharp drop in the acquirer\'s stock that reprices the economics, can turn a steady spread-earner into a loss. Broad risk-off episodes can also widen spreads faster than they close. The sleeve looks bad in the short run even when most deals eventually close.',
    ],
    officialUrl: 'https://www.proshares.com/our-etfs/strategic/mrgr',
    officialLabel: 'ProShares (MRGR)',
  },

  attr: {
    yahooSymbol: 'ATTR',
    hubCategoryId: 'volatility',
    badge: 'Volatility',
    h1Title: 'ATTR — Arin Tactical Tail Risk ETF',
    displayTicker: 'ATTR',
    issuer: 'ETF Architect / Arin Risk Advisors',
    inception: 'Oct 27, 2025',
    addedToSite: '2026-04-25',
    structure: 'Tail-risk equity overlay',
    mer: '0.63%',
    aum: '~$90M',
    pageTitle: 'ATTR ETF — Alpha Stacking',
    description: 'Arin Tactical Tail Risk ETF (ATTR): U.S. large-cap exposure with active tail-risk mitigation.',
    contentFormat: 'html',
    lede:
      'ATTR is an actively managed tail-risk sleeve that seeks U.S. large-cap participation while mitigating severe drawdowns through options structures and tactical overlays.',
    strategyParas: [
      'ATTR blends equity index exposure with options on large-cap benchmarks (S&P 500-linked structures), aiming to retain upside participation while dampening left-tail outcomes in stress environments.',
      'The trade-off is explicit carry cost: hedging and convexity overlays can lag in quiet bull markets, and implementation (strike selection, roll timing, collateral use, and ETF-of-ETF sleeves such as tail-risk allocations) drives realized outcomes versus a plain beta benchmark.',
    ],
    pedigreeParas: ped(
      `ATTR sits on ETF Architect’s operating platform (Empowered Funds, LLC dba EA Advisers), with Arin Risk Advisors as sub-adviser; the structure is a specialist derivatives/risk-management stack rather than plain index replication.`,
      `ETF Architect is a boutique ETF platform (sub-scale versus mega issuers), which often means differentiated exposures and tighter product focus, but also requires investors to monitor liquidity, spreads, and portfolio disclosures more actively than for broad core-beta funds.`,
    ),
    outperfParas: [
      'Outperforms in <strong>fast-volatility expansions</strong>, gap-down tapes, and correlation spikes where options convexity can offset part of equity drawdown pressure.',
      'Underperforms in <strong>smooth, low-volatility melt-ups</strong> when protection spend and hedge drag dominate.',
    ],
    officialUrl: 'https://arinetfs.com/attr',
    officialLabel: 'Arin ETFs (ATTR)',
  },


  mate: {
    yahooSymbol: 'MATE',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'MATE — Man Active Trend Enhanced ETF',
    displayTicker: 'MATE',
    issuer: 'Man Group',
    inception: 'Dec 16, 2025',
    addedToSite: '2026-05-03',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.97%',
    aum: '~$37M',
    pageTitle: 'MATE ETF — Alpha Stacking',
    description:
      'Man Active Trend Enhanced ETF (MATE): 100% S&P 500 plus 100% Man-managed trend-following futures on the same capital. When it earns and how it fits in an alpha stacking portfolio.',
    contentFormat: 'html',
    lede: fb.MATE_LEDE_HTML,
    strategyParas: fb.MATE_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.MATE_PEDIGREE_PARAS_HTML,
    outperfParas: fb.MATE_OUTPERF_PARAS_HTML,
    officialUrl: 'https://www.man.com/products/man-active-trend-enhanced-etf',
    officialLabel: 'MATE official page',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          "MATE allocates roughly 100% S&P 500 notional to the equity sleeve of the stack."
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          "MATE's alpha sleeve is approximately 100% trend-following managed futures, spanning equities, rates, currencies, and commodities. It's designed to diversify the equity core across macro environments."
        ),
      },
      footnotes: [
        'Grades above are based on 4 months of live data and should be treated as provisional. Short history may not capture a full market-cycle.',
      ],
    },
  },

  rssy: {
    yahooSymbol: 'RSSY',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'RSSY — Return Stacked U.S. Stocks & Futures Yield ETF',
    displayTicker: 'RSSY',
    issuer: 'Tidal Trust II / Tidal Investments LLC (adviser)',
    inception: 'May 28, 2024',
    addedToSite: '2026-05-03',
    structure: 'Return-stacked US equity + futures yield',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.98%',
    aum: '~$96M',
    pageTitle: 'RSSY ETF — Alpha Stacking',
    description:
      'Return Stacked U.S. Stocks & Futures Yield ETF (RSSY): equity stack, futures yield sleeve, and manager context.',
    contentFormat: 'html',
    lede: fb.RSSY_LEDE_HTML,
    strategyParas: fb.RSSY_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.RSSY_PEDIGREE_PARAS_HTML,
    outperfParas: fb.RSSY_OUTPERF_PARAS_HTML,
    officialUrl: 'https://www.returnstackedetfs.com/rssy-return-stacked-us-stocks-futures-yield/',
    officialLabel: 'RSSY official page',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'RSSY targets roughly 100% notional large-cap U.S. equity (ETFs, futures, or combinations) alongside a parallel sleeve (Return Stacked® structure).'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is a quantitative futures-yield program: long and short futures across commodities, rates, currencies, and equity indices targeting roll and curve payoffs rather than pure directional beta.'
        ),
      },
    },
  },

  hfgm: {
    yahooSymbol: 'HFGM',
    hubCategoryId: 'global-macro',
    badge: 'Global macro',
    h1Title: 'HFGM — Unlimited HFGM Global Macro ETF',
    displayTicker: 'HFGM',
    issuer: 'Unlimited ETFs / Unlimited Funds, Inc. (sub-adviser)',
    inception: 'April 14, 2025',
    addedToSite: '2026-05-03',
    capitalBucketExposurePct: 50,
    alphaBucketExposurePct: 100,
    mer: '1.00%',
    aum: '~$35M',
    pageTitle: 'HFGM ETF — Alpha Stacking',
    description:
      'HFGM replicates hedge fund Global Macro sector returns in an ETF wrapper: long and short positions in ETFs and listed futures, 1% fee, daily liquidity. When it earns and what kills it.',
    contentFormat: 'html',
    belowChart: HFGM_PROXY_NOTE_HTML,
    lede: fb.HFGM_LEDE_HTML,
    strategyParas: fb.HFGM_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.HFGM_PEDIGREE_PARAS_HTML,
    outperfParas: fb.HFGM_OUTPERF_PARAS_HTML,
    officialUrl: 'https://unlimitedetfs.com/hfgm/',
    officialLabel: 'HFGM official page',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'HFGM holds an estimated ~50% S&P 500–style equity sleeve (futures and related exposure) alongside macro alternatives per Unlimited’s published holdings. The grade scores that equity book versus SPY, net of costs.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The non-core sleeve is systematic global macro: rates, FX, commodities, and selective equity beta implemented with ETFs and listed futures to replicate hedge-fund Global Macro sector returns.'
        ),
      },
      notes: [
        'Sleeve split estimated from sponsor materials and published holdings. Grades updated when materially new data is available.',
      ],
    },
  },
  rssb: {
    yahooSymbol: 'RSSB',
    hubCategoryId: 'return-stacked-ge-2x',
    badge: 'Return Stacked - 2x',
    h1Title: 'RSSB — Return Stacked® Global Stocks & Bonds ETF',
    displayTicker: 'RSSB',
    issuer: 'Tidal / Return Stacked ETFs',
    inception: 'Feb 6, 2024',
    addedToSite: '2026-05-05',
    structure: 'Return-stacked global equity + Treasuries',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.41%',
    aum: '~$500M',
    pageTitle: 'RSSB ETF — Alpha Stacking',
    description: 'Return Stacked Global Stocks & Bonds ETF (RSSB).',
    contentFormat: 'html',
    lede:
      'RSSB stacks a global-equity sleeve with a U.S. Treasury futures sleeve so one dollar carries stock beta plus duration ballast in a single ETF.',
    strategyParas: [
      'The fund keeps broad global equity exposure and layers Treasury futures on top, usually targeting a full additional bond sleeve without requiring a separate cash bond allocation. Daily rebalancing and futures roll mechanics are central to tracking behavior.',
      'Because bonds are added through derivatives, realized carry, collateral yield, and term-structure shape matter more than in a plain stock index ETF. This is a structural 2-sleeve allocation tool, not a tactical macro timer.',
    ],
    pedigreeParas: TIDAL_RETURN_STACKED_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when global equities trend while Treasuries provide positive carry or convex diversification, especially in growth-slowdown environments where duration offsets part of equity path risk.',
      'Underperforms when <strong>stocks and long-duration bonds sell off together</strong> under inflation shocks or repricing in real yields, because both sleeves can be pressured at the same time.',
    ],
    officialUrl: 'https://www.returnstackedetfs.com/return-stacked-global-stocks-bonds/',
    officialLabel: 'Return Stacked ETFs (RSSB)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'RSSB carries a global equity sleeve as the capital bucket. The grade scores that equity component versus SPY under the site framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is U.S. Treasury futures layered through derivatives. The alpha grade measures whether that overlay clears hurdle versus costs.'
        ),
      },
    },
  },
  gdt: {
    yahooSymbol: 'GDT',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'GDT — WisdomTree Efficient TIPS Plus Gold Fund',
    displayTicker: 'GDT',
    issuer: 'WisdomTree',
    inception: 'Jan 22, 2026',
    addedToSite: '2026-05-05',
    structure: 'Capital-efficient TIPS + gold futures',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 90,
    mer: '0.30%',
    aum: '~$9M',
    pageTitle: 'GDT ETF — Alpha Stacking',
    description: 'WisdomTree Efficient TIPS Plus Gold Fund (GDT).',
    contentFormat: 'html',
    lede:
      'GDT pairs a TIPS core with a gold futures overlay in a capital-efficient wrapper designed for inflation-sensitive diversification.',
    strategyParas: [
      'The equity-like risk in this fund is minimal; the core sleeve is inflation-linked Treasuries while gold is added through futures. Positioning therefore reflects both real-rate duration and commodity futures dynamics.',
      'This profile can differ meaningfully from holding bullion plus a short-duration bond ETF because futures roll, collateral, and duration path effects influence returns in different macro environments.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when inflation expectations rise or real yields fall enough that gold and TIPS both contribute, producing a cleaner inflation-hedge environment than nominal-duration exposure alone.',
      'Underperforms when <strong>real yields rise sharply</strong> and gold weakens at the same time, which can pressure both sleeves despite the diversification intent.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/gdt',
    officialLabel: 'WisdomTree (GDT)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'GDT uses a TIPS sleeve as the capital bucket. The grade scores that inflation-linked fixed-income component versus benchmark under the same framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is gold futures overlay notional. The alpha grade evaluates whether that non-equity sleeve adds enough return above hurdle.'
        ),
      },
    },
  },
  ntsx: {
    yahooSymbol: 'NTSX',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'NTSX — WisdomTree U.S. Efficient Core Fund',
    displayTicker: 'NTSX',
    issuer: 'WisdomTree',
    inception: 'Aug 2, 2018',
    addedToSite: '2026-05-05',
    structure: '90/60 U.S. equity + Treasuries',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 60,
    mer: '0.20%',
    aum: '~$1.3B',
    pageTitle: 'NTSX ETF — Alpha Stacking',
    description: 'WisdomTree U.S. Efficient Core Fund (NTSX).',
    contentFormat: 'html',
    lede:
      'NTSX is WisdomTree’s 90/60 U.S. core design: broad U.S. equities plus a Treasury futures sleeve in one capital-efficient ETF.',
    strategyParas: [
      'The fund typically allocates about 90% to equities and uses Treasury futures to add duration without fully funding a second cash bond allocation. That can maintain high equity participation while introducing a bond sleeve.',
      'Implementation relies on futures collateral and roll execution, so results versus a separately funded stock/bond portfolio can diverge through time even when headline exposures look similar.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when U.S. equities rise while Treasury duration is neutral-to-helpful, or when growth shocks lift bonds enough to partially cushion equity volatility.',
      'Underperforms when <strong>equities and duration lose together</strong> in inflationary repricing environments where both sleeves face drawdown pressure.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/ntsx',
    officialLabel: 'WisdomTree (NTSX)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'NTSX targets roughly 90% U.S. equity exposure as the capital sleeve. The grade scores that equity component versus SPY under the site framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is Treasury futures notional (~60% target) layered through derivatives. The alpha grade scores return above hurdle for that non-equity sleeve.'
        ),
      },
    },
  },
  ntsi: {
    yahooSymbol: 'NTSI',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'NTSI — WisdomTree International Efficient Core Fund',
    displayTicker: 'NTSI',
    issuer: 'WisdomTree',
    inception: 'May 18, 2021',
    addedToSite: '2026-05-05',
    structure: '90/60 developed ex-U.S. equity + Treasuries',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 60,
    mer: '0.26%',
    aum: '~$430M',
    pageTitle: 'NTSI ETF — Alpha Stacking',
    description: 'WisdomTree International Efficient Core Fund (NTSI).',
    contentFormat: 'html',
    lede:
      'NTSI extends the 90/60 framework to developed ex-U.S. equities with a Treasury futures overlay to improve capital efficiency.',
    strategyParas: [
      'The equity sleeve focuses on developed markets outside the U.S., while U.S. Treasury futures provide the added duration sleeve. Currency and regional factor moves can dominate short-run performance.',
      'Compared with holding separate international equity and bond funds, NTSI concentrates implementation risk in one wrapper but can simplify sleeve sizing inside multi-asset portfolios.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when developed ex-U.S. equities lead and Treasury duration is stable-to-positive, particularly when non-U.S. cyclicals participate without a bond selloff.',
      'Underperforms when <strong>international equities lag and U.S. rates reset higher</strong>, because both the equity and duration sleeves can be pressured together.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/ntsi',
    officialLabel: 'WisdomTree (NTSI)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'NTSI targets roughly 90% developed ex-U.S. equity exposure as the capital sleeve. The grade scores that equity component versus SPY under the site framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is Treasury futures notional (~60% target) layered through derivatives. The alpha grade scores return above hurdle for that non-equity sleeve.'
        ),
      },
    },
  },
  ntse: {
    yahooSymbol: 'NTSE',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'NTSE — WisdomTree Emerging Markets Efficient Core Fund',
    displayTicker: 'NTSE',
    issuer: 'WisdomTree',
    inception: 'May 20, 2021',
    addedToSite: '2026-05-05',
    structure: '90/60 emerging-markets equity + Treasuries',
    capitalBucketExposurePct: 90,
    alphaBucketExposurePct: 60,
    mer: '0.32%',
    aum: '~$47M',
    pageTitle: 'NTSE ETF — Alpha Stacking',
    description: 'WisdomTree Emerging Markets Efficient Core Fund (NTSE).',
    contentFormat: 'html',
    lede:
      'NTSE applies the efficient-core model to emerging-markets equities, pairing EM beta with a Treasury futures sleeve in one fund.',
    strategyParas: [
      'The strategy keeps an EM equity core and overlays Treasury duration via futures, aiming to preserve growth participation while adding a rates-sensitive diversifier.',
      'EM equity path, USD environment changes, and Treasury term-structure moves can all drive outcomes; this is best viewed as a packaged two-sleeve allocation rather than a single-factor equity ETF.',
    ],
    pedigreeParas: WISDOMTREE_PEDIGREE_PARAS,
    outperfParas: [
      'Outperforms when emerging markets advance in a stable-to-falling real-rate backdrop, where both EM risk appetite and duration support can contribute.',
      'Underperforms when <strong>EM risk assets de-rate during rising U.S. real yields</strong>, which can pressure both sleeves simultaneously.',
    ],
    officialUrl: 'https://www.wisdomtree.com/investments/etfs/capital-efficient/ntse',
    officialLabel: 'WisdomTree (NTSE)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'NTSE targets roughly 90% emerging-markets equity exposure as the capital sleeve. The grade scores that equity component versus SPY under the site framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is Treasury futures notional (~60% target) layered through derivatives. The alpha grade scores return above hurdle for that non-equity sleeve.'
        ),
      },
    },
  },
  avdv: {
    yahooSymbol: 'AVDV',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'AVDV — Avantis International Small Cap Value ETF',
    displayTicker: 'AVDV',
    issuer: 'Avantis Investors',
    inception: 'Sep 24, 2019',
    addedToSite: '2026-05-05',
    structure: 'International small-cap value factor',
    mer: '0.36%',
    aum: '~$15B',
    pageTitle: 'AVDV ETF — Alpha Stacking',
    description: 'Avantis International Small Cap Value ETF (AVDV).',
    contentFormat: 'html',
    lede:
      'AVDV targets developed ex-U.S. small-cap value stocks with profitability screens in an active, implementation-focused factor wrapper.',
    strategyParas: [
      'The portfolio leans into value and size while emphasizing firms with stronger expected profitability than pure deep-value screens. It is active in execution but anchored to systematic factor inputs.',
      'Turnover, country weights, and liquidity management matter for realized results in international small caps, where index-like replication can be expensive and capacity constrained.',
    ],
    pedigreeParas: ped(
      `Avantis is the systematic equity arm within the American Century platform and focuses on factor implementation quality rather than headline-theory marketing.`,
      `The sponsor is now a large ETF franchise by assets, giving AVDV meaningful scale and tradability compared with many niche international small-cap products.`,
    ),
    outperfParas: [
      'Outperforms when <strong>value spreads and small-cap risk premia widen positively</strong> outside the U.S., especially in cyclical recoveries with broad earnings participation.',
      'Underperforms during momentum-led mega-cap or growth-dominant tapes where international small value is left behind for extended periods.',
    ],
    officialUrl: 'https://www.avantisinvestors.com/avantis-investments/avantis-international-small-cap-value-etf',
    officialLabel: 'Avantis (AVDV)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'AVDV is an international small-cap value equity sleeve. The grade scores its equity-side excess return versus benchmark after fees.'
        ),
      },
    },
  },
  cowz: {
    yahooSymbol: 'COWZ',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'COWZ — Pacer U.S. Cash Cows 100 ETF',
    displayTicker: 'COWZ',
    issuer: 'Pacer ETFs',
    inception: 'Dec 16, 2016',
    addedToSite: '2026-05-05',
    structure: 'U.S. free-cash-flow yield factor',
    mer: '0.49%',
    aum: '~$30B',
    pageTitle: 'COWZ ETF — Alpha Stacking',
    description: 'Pacer U.S. Cash Cows 100 ETF (COWZ).',
    contentFormat: 'html',
    lede:
      'COWZ screens U.S. large-cap stocks for high free-cash-flow yield, emphasizing cash-generation quality over headline earnings optics.',
    strategyParas: [
      'The index starts from a large-cap universe, excludes financials, and reweights by free-cash-flow yield. Sector tilts can be large and shift quickly as valuation and cash-flow cycles rotate.',
      'Because the methodology is rules-based, factor crowding and rebalance windows can influence short-run performance versus broad market cap indexes.',
    ],
    pedigreeParas: ped(
      `Pacer built a differentiated franchise around “cash cows” indexing and now runs one of the largest thematic-factor ETF complexes outside the biggest index issuers.`,
      `COWZ’s scale has improved secondary-market liquidity and execution depth, but users should still expect factor-style relative cycles rather than benchmark-like behavior.`,
    ),
    outperfParas: [
      'Outperforms when markets reward durable cash generation, valuation discipline, and balance-sheet quality over long-duration growth narratives.',
      'Underperforms when <strong>speculative growth and duration-sensitive sectors lead</strong> and high-cash-flow value exposures lag broad beta.',
    ],
    officialUrl: 'https://www.paceretfs.com/products/COWZ',
    officialLabel: 'Pacer ETFs (COWZ)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'COWZ is a rules-based U.S. equity factor sleeve. The grade scores equity-side excess return versus benchmark after costs.'
        ),
      },
    },
  },
  ptf: {
    yahooSymbol: 'PTF',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'PTF — Invesco Dorsey Wright Technology Momentum ETF',
    displayTicker: 'PTF',
    issuer: 'Invesco / Dorsey Wright',
    inception: 'Oct 12, 2006',
    addedToSite: '2026-05-05',
    structure: 'Technology momentum factor',
    mer: '0.68%',
    aum: '~$300M',
    pageTitle: 'PTF ETF — Alpha Stacking',
    description: 'Invesco Dorsey Wright Technology Momentum ETF (PTF).',
    contentFormat: 'html',
    lede:
      'PTF applies Dorsey Wright relative-strength momentum rules to U.S. technology stocks in a concentrated sector-factor sleeve.',
    strategyParas: [
      'The index ranks eligible technology names by momentum and refreshes holdings on a rules-based schedule. That creates a high-conviction tech trend profile rather than broad sector beta.',
      'As with most momentum strategies, turnover and trend persistence are the key return drivers; fast reversals can quickly erode prior leadership signals.',
    ],
    pedigreeParas: ped(
      `Invesco’s Dorsey Wright lineup is one of the longest-running momentum ETF families in U.S. markets, built around transparent relative-strength rankings.`,
      `Invesco’s scale supports fund operations and liquidity, while Dorsey Wright provides the factor-construction process that differentiates PTF from cap-weighted tech ETFs.`,
    ),
    outperfParas: [
      'Outperforms when <strong>technology leadership is persistent</strong> and relative-strength trends remain intact across rebalance windows.',
      'Underperforms during sharp factor reversals or broad, low-dispersion rebounds where previously weak tech cohorts mean-revert faster than momentum rules can adapt.',
    ],
    officialUrl:
      'https://www.invesco.com/us/en/financial-products/etfs/invesco-dorsey-wright-technology-momentum-etf.html',
    officialLabel: 'Invesco (PTF)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'PTF is a technology momentum equity sleeve. The grade scores equity-side excess return versus benchmark after costs.'
        ),
      },
    },
  },
  hard: {
    yahooSymbol: 'HARD',
    hubCategoryId: 'single-asset-managed-futures',
    badge: 'Managed futures - single asset',
    h1Title: 'HARD — Simplify Commodities Strategy No K-1 ETF',
    displayTicker: 'HARD',
    issuer: 'Simplify Asset Management',
    inception: 'Feb 2026',
    addedToSite: '2026-05-05',
    structure: 'Long/short hard-assets and commodities',
    mer: '0.95%',
    aum: '~$10M',
    pageTitle: 'HARD ETF — Alpha Stacking',
    description: 'Simplify Commodities Strategy No K-1 ETF (HARD).',
    contentFormat: 'html',
    lede:
      'HARD is a systematic long/short commodities sleeve built for hard-asset exposure without K-1 tax reporting.',
    strategyParas: [
      'The strategy runs long and short positions across commodity-linked futures markets using rules-based models, so outcomes depend on trend, carry, and curve dynamics rather than a static long-only commodity basket.',
      'Because this is a derivatives-heavy implementation, collateral yield, roll behavior, and contract selection are core performance drivers in addition to directional commodity moves.',
    ],
    pedigreeParas: ped(
      `Simplify is an alternatives-focused ETF sponsor that packages institutional-style derivatives strategies in listed wrappers with daily liquidity and transparent disclosures.`,
      `HARD extends that lineup into hard-assets with a no-K-1 design, giving taxable-account investors commodity strategy access in 1099 form without commodity partnership reporting complexity.`,
      SIMPLIFY_PEDIGREE_CAUTION,
    ),
    outperfParas: [
      'Outperforms when cross-commodity dispersion and trend strength are high enough for long/short positioning to harvest both relative-value and directional opportunities.',
      'Underperforms in low-dispersion, range-bound tapes where futures trends repeatedly reverse and roll dynamics offer limited carry support.',
    ],
    officialUrl: 'https://www.simplify.us/etfs/hard-simplify-commodities-strategy-no-k1-etf',
    officialLabel: 'Simplify (HARD)',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'Alpha comes from directional and relative-value positioning across commodity futures markets, not from broad equity beta.'
        ),
      },
    },
  },
  hold: {
    yahooSymbol: 'HOLD',
    hubCategoryId: 'return-stacked-lt-2x',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'HOLD — Harbor Alpha Layering ETF',
    displayTicker: 'HOLD',
    issuer: 'Harbor Capital / PanAgora',
    inception: 'Aug 13, 2025',
    addedToSite: '2026-05-05',
    structure: 'Equity + managed futures layering',
    capitalBucketExposurePct: 75,
    alphaBucketExposurePct: 75,
    mer: '0.70%',
    aum: '~$20M',
    pageTitle: 'HOLD ETF — Alpha Stacking',
    description: 'Harbor Alpha Layering ETF (HOLD).',
    contentFormat: 'html',
    lede:
      'HOLD layers a U.S. equity sleeve with a trend-following managed-futures sleeve in one ETF to keep beta participation while adding diversifying macro exposure.',
    strategyParas: [
      'The structure combines broad equity exposure and systematic futures positioning, so investors get a return-stacked profile rather than a static 60/40 allocation. Futures sleeves can be long or short across major contracts as trends evolve.',
      'Realized outcomes depend on trend persistence, futures roll/carry, and equity environment. In fast mean-reversion periods, the managed-futures overlay can lag or offset equity direction unexpectedly.',
    ],
    pedigreeParas: ped(
      `Harbor Capital operates a growing active ETF platform and uses specialist sub-advisers for targeted strategies; HOLD is sub-advised by PanAgora, a quantitative manager with long institutional track records.`,
      `The design targets institutional-style alpha layering in a listed format: transparent ETF vehicle, daily liquidity, and a multi-sleeve process that investors can monitor through fund disclosures.`,
    ),
    outperfParas: [
      'Outperforms when equity participation remains constructive and macro trends are persistent enough for managed futures to add non-correlated return on top of the core beta sleeve.',
      'Underperforms when <strong>equity and trend signals whipsaw together</strong>, especially in low-dispersion, choppy tapes that erode systematic futures positioning.',
    ],
    officialUrl: 'https://www.harborcapital.com/etf/hold/',
    officialLabel: 'Harbor Capital (HOLD)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'HOLD targets roughly 75% passive U.S. equity exposure as the capital sleeve. The grade scores that equity component versus SPY under the site framework.'
        ),
      },
      alpha: {
        tooltip: alphaEfficiencyStackedTooltip(
          'The second sleeve is a trend-following managed-futures program (~75% target). The alpha grade scores whether that overlay clears hurdle versus costs.'
        ),
      },
    },
  },

  ils: {
    yahooSymbol: 'ILS',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'ILS - Brookmont Catastrophic Bond ETF',
    displayTicker: 'ILS',
    issuer: 'Brookmont Capital Management',
    inception: 'Apr 1, 2025',
    addedToSite: '2026-11-02',
    structure: 'Actively managed catastrophe bonds and insurance-linked securities',
    mer: '1.58% net (2.65% gross)',
    aum: '~$151M',
    pageTitle: 'ILS ETF - Alpha Stacking',
    description:
      'Brookmont Catastrophic Bond ETF (ILS): actively managed catastrophe bonds and insurance-linked securities.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'ILS holds <strong>catastrophe bonds and insurance-linked securities</strong>, seeking income from assuming defined natural-disaster risk rather than taking conventional interest-rate or corporate-credit exposure.',
    strategyParas: [
      'Catastrophe bonds transfer specified insurance losses from insurers and reinsurers to capital-market investors. ILS buys a diversified book of event-linked bonds and related insurance-linked securities, typically issued through special-purpose vehicles. Investors collect coupon income while covered events stay below the contract trigger, but can lose principal when a qualifying loss breaches it.',
      'The central bet is <strong>event risk, not duration risk</strong>. Hurricanes, earthquakes, wildfires, floods, and other insured perils drive outcomes more directly than Treasury yields or corporate earnings. The underlying market trades over the counter and individual securities can be difficult to value in stressed periods, so daily ETF liquidity does not eliminate liquidity, model, trigger, or mark-to-market risk.',
    ],
    pedigreeParas: ped(
      'Brookmont Capital Management is the adviser to ILS, with King Ridge Capital Advisors serving as sub-adviser for the insurance-linked-securities book. That division matters: catastrophe-bond underwriting depends on peril modeling, attachment points, collateral terms, and reinsurer-specific deal selection rather than a standard corporate-bond research process.',
      'ILS launched in April 2025 and had about $151 million in net assets as of October 27, 2026. Its stated 2.65% gross expense ratio is currently reduced to <strong>1.58% net</strong> by a 1.07% waiver and expense reimbursement. The expense limitation runs through April 30, 2027 and can be reevaluated after that date, so investors should not treat the current net figure as permanent. The fund is still young, so its public track record has not yet covered a full range of major-loss seasons.',
    ),
    outperfParas: [
      'ILS can outperform when <strong>insurance pricing is firm and covered losses stay contained</strong>: premiums reset higher after constrained reinsurance capacity, while diversified exposures avoid large trigger events. That creates a source of carry with a return path that can remain independent from equity and duration shocks.',
      'ILS can underperform after <strong>large correlated catastrophe losses</strong>, particularly when one season produces multiple hurricanes, earthquakes, or wildfires that impair several holdings at once. <em>Favorable tape:</em> firm insurance pricing with limited covered-loss activity. <em>Hostile tape:</em> large correlated catastrophe losses that breach bond triggers and force marks lower.',
    ],
    officialUrl: 'https://ilsetf.com/ils',
    officialLabel: 'Brookmont Capital (ILS)',
    sources: [
      {
        label: 'SEC semi-annual shareholder report (ILS)',
        url: 'https://www.sec.gov/Archives/edgar/data/1771146/000199937126020092/ils-ncsrs_063026.htm',
      },
    ],
  },

  jaaa: {
    yahooSymbol: 'JAAA',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'JAAA - Janus Henderson AAA CLO ETF',
    displayTicker: 'JAAA',
    issuer: 'Janus Henderson Investors',
    inception: 'Oct 16, 2020',
    addedToSite: '2026-05-22',
    structure: 'AAA CLO (floating rate)',
    mer: '0.20%',
    aum: '~$27B',
    pageTitle: 'JAAA ETF — Alpha Stacking',
    description:
      'Janus Henderson AAA CLO ETF (JAAA): actively managed floating-rate AAA-rated collateralized loan obligation fund.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'JAAA seeks current income by actively selecting <strong>AAA-rated CLO tranches</strong>, delivering floating-rate yield above short-term rates with near-zero duration and equity correlation.',
    strategyParas: [
      'Collateralized loan obligations are securitizations backed by diversified pools of leveraged corporate loans. <strong>AAA-rated tranches</strong> sit at the top of the CLO capital structure and absorb losses only after every junior tranche below them is wiped out — a structural buffer that has protected AAA investors through multiple credit cycles including 2008. JAAA targets this senior tier exclusively, selecting across deal managers, vintages, and loan sectors rather than passively tracking an index.',
      'Coupons reset monthly (SOFR plus a credit spread), so the fund carries effectively <strong>no duration risk</strong> to rising interest rates. When the Fed lifts short-term rates the coupon income rises in lockstep. The tradeoff: credit-spread widening in acute stress events, though AAA CLO spreads have historically compressed again quickly once liquidity normalizes. The prospectus covers swap counterparty exposure and concentration limits.',
    ],
    pedigreeParas: ped(
      'John Kerschner (Head of U.S. Securitized Products at Janus Henderson) co-managed the launch of JAAA in October 2020 alongside Nick Childs and Jessica Shill. The fund was the first listed AAA CLO ETF in the U.S. and grew to more than $27 billion by 2026, making it one of the largest actively managed fixed-income ETFs in the country. The securitized products desk manages across the full CLO capital structure and has covered this asset class through multiple market cycles.',
      'Janus Henderson Group plc managed approximately $379 billion in assets under management as of the end of 2024 (per annual report filings), spanning global equity, fixed income, multi-asset, and alternatives from offices in Denver, London, and Sydney. The firm runs institutional and retail mandates and is one of the larger independent active managers globally.',
    ),
    outperfParas: [
      'Outperforms when the federal funds rate is elevated: coupons reset upward each month, compounding a <strong>carry spread above T-bills</strong> that equity portfolios cannot replicate without duration or credit risk. Stable CLO deal flow and well-functioning leveraged-loan markets let the fund reinvest at prevailing rates without forced selling.',
      'Underperforms when <strong>CLO spreads gap out sharply</strong> in a broad credit event, as NAV reflects mark-to-market prices on thinly traded CLO tranches even if no credit losses are realized. Favorable tape is a high-rate, orderly-credit environment where carry compounds cleanly and the structural protection of AAA seniority is never tested.',
    ],
    officialUrl: 'https://www.janushenderson.com/en-us/investor/etf/jaaa/',
    officialLabel: 'Janus Henderson (JAAA)',
  },

  cloa: {
    yahooSymbol: 'CLOA',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'CLOA - iShares AAA CLO Active ETF',
    displayTicker: 'CLOA',
    issuer: 'BlackRock / iShares',
    inception: 'Jan 10, 2023',
    addedToSite: '2026-05-22',
    structure: 'AAA CLO (floating rate)',
    mer: '0.20%',
    aum: '~$2.1B',
    pageTitle: 'CLOA ETF — Alpha Stacking',
    description:
      'iShares AAA CLO Active ETF (CLOA): BlackRock actively managed fund investing in USD-denominated AAA-rated CLO tranches.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'CLOA is BlackRock\'s actively managed entry into <strong>AAA-rated CLO investing</strong>, targeting USD-denominated senior CLO tranches for floating-rate structured credit income.',
    strategyParas: [
      'CLOA invests in USD-denominated CLOs rated <strong>AAA at the senior tranche level</strong>: the highest-quality layer of structured credit, sitting atop the capital structure of a diversified pool of leveraged corporate loans. BlackRock\'s active selection across CLO managers, vintages, and underlying loan sectors aims to optimize yield pickup versus short-term rates while keeping the portfolio inside the AAA envelope.',
      'Like JAAA, CLOA benefits from the <strong>floating-rate coupon</strong> structure: distributions reset monthly with SOFR, eliminating duration sensitivity. Spread compression and deal-level selection drive incremental return. The fund is smaller than JAAA, which can mean slightly wider bid/ask spreads on individual CLO positions, but BlackRock\'s market access and primary-deal relationships offset some of that size disadvantage.',
    ],
    pedigreeParas: ped(
      'CLOA launched in January 2023 on BlackRock\'s iShares platform, the world\'s largest ETF issuer by assets. The iShares active fixed-income team manages the fund, drawing on BlackRock\'s global credit research infrastructure, primary-deal access to new CLO issuance, and proprietary risk analytics. The iShares active platform now spans a broad range of actively managed bond strategies in an ETF wrapper.',
      'BlackRock managed approximately $11.6 trillion in assets under management as of end of 2024 (per annual earnings filings), making it the largest asset manager in the world. Its fixed-income platform is one of the deepest in the industry, with relationships across every major CLO deal manager. That scale provides early access to new deals and liquidity that smaller securitized-credit teams cannot easily replicate.',
    ),
    outperfParas: [
      'Outperforms when <strong>short rates are elevated and CLO spreads are stable</strong>: the floating coupon compounds carry above T-bills each month, and BlackRock\'s primary-market access allows CLOA to participate in new deals at competitive spreads rather than buying seasoned paper in the secondary market.',
      'Underperforms when <strong>CLO secondary market liquidity contracts sharply</strong>, forcing mark-to-market spreads wider on thinly priced positions. As a newer and smaller fund vs JAAA, spread impact on individual trades is somewhat larger. Favorable tape is the same as for any AAA CLO fund: a high-short-rate, orderly-credit environment where the structural seniority of AAA tranches is never approached.',
    ],
    officialUrl: 'https://www.ishares.com/us/products/336360/ishares-aaa-clo-active-etf',
    officialLabel: 'iShares (CLOA)',
  },

  virt: {
    yahooSymbol: 'VIRT',
    hubCategoryId: 'volatility',
    badge: 'Volatility',
    h1Title: 'VIRT — Virtu Financial',
    displayTicker: 'VIRT',
    issuer: 'Virtu Financial',
    inception: 'Apr 2015',
    addedToSite: '2026-06-30',
    structure: 'HFT market-maker (single stock)',
    mer: 'N/A (common stock)',
    aum: '~$5B market cap',
    pageTitle: 'VIRT — Virtu Financial — Alpha Stacking',
    description:
      'Virtu Financial (VIRT): the only pure-play HFT market-maker stock. How Virtu profits from volatility spikes without the roll drag that erodes VIX ETFs.',
    contentFormat: 'html',
    lede:
      'VIRT is a single equity, not an ETF, but it is the only pure-play expression of <strong>high-frequency market-making</strong> available to retail investors. Virtu Financial earns by quoting bid/ask spreads across thousands of instruments; when volatility spikes and spreads widen, revenue accelerates without the persistent roll drag that eats into traditional VIX futures ETFs over time.',
    strategyParas: [
      'Virtu makes money from the bid/ask spread it provides as a market-maker. In low-volatility environments spreads compress and so does revenue. When <strong>volatility spikes</strong> — whether from macro shock, earnings season, or a liquidity event — spreads widen and trade volumes surge, both of which directly expand Virtu\'s capture. The business earns most in the environments traditional investors find most painful.',
      'The comparison to VIX ETFs is structural. VIX futures roll from the front month to the next each week; in the typical upward-sloping (contango) VIX futures curve, that roll costs roughly 5 to 10 percent per month in quiet periods. VIRT does not carry this drag. The trade-off is that VIRT is a single operating company with its own cost structure, competitive pressures, and execution risk, not a passive index product. AUM concentration, regulatory changes to market-maker obligations, and technology investment cycles all affect realized returns in ways that differ from a derivatives sleeve.',
    ],
    pedigreeParas: ped(
      `Virtu Financial was founded in 2008 and went public on Nasdaq in April 2015. The firm operates as one of the largest electronic market-makers globally, quoting across equities, options, ETFs, fixed income, currencies, and commodities. Its 2017 acquisition of KCG Holdings made it the dominant HFT market-maker in U.S. equities by volume.`,
      `Virtu's reported adjusted net trading income is highly sensitive to industry-wide realized volatility, as disclosed in its quarterly earnings. The firm runs a proprietary technology stack and holds FINRA broker-dealer registration; its competitive moat is speed, co-location infrastructure, and regulatory relationships rather than human capital. Verify the most recent 10-K for current revenue mix and capital allocation policy before sizing a position.`,
    ),
    outperfParas: [
      'Outperforms when <strong>realized volatility is elevated and sustained</strong>: macro dislocations, acute risk-off events, or active earnings seasons that push spreads wide across many instruments simultaneously. Unlike VIX futures vehicles, there is no roll cost eroding gains while the market is in stress.',
      'Underperforms in <strong>compressed, low-volatility melt-up tapes</strong> where spreads narrow across markets and trade volumes thin. The business is also exposed to competitive pressure from rival HFT firms and regulatory changes to market-structure rules, which can compress margins independently of volatility levels.',
    ],
    officialUrl: 'https://ir.virtu.com',
    officialLabel: 'Virtu Financial (IR)',
    monthlyGradeRecompute: false,
    efficiency: {
      alpha: {
        grade: 'A',
        tooltip: alphaEfficiencyUnstackedTooltip(
          'Alpha is scored as VIRT\'s annualized total return above the risk-free rate. Virtu\'s spread-capture business is not market-directional, so excess return over T-bills is the right hurdle rather than equity beta. Returns are lumpy: very high in volatile years (2018, 2020, 2022) and modest when vol is compressed.'
        ),
      },
    },
  },
}

export const CA_ETF_DYNAMIC_REGISTRY: Record<string, EtfDynamicDef> = {
  baaa: {
    yahooSymbol: 'BAAA.TO',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'BAAA.TO - Brompton Wellington Square AAA CLO ETF',
    displayTicker: 'BAAA / BAAA.U',
    issuer: 'Brompton Funds',
    inception: 'Apr 22, 2025',
    addedToSite: '2026-05-23',
    structure: 'Actively managed AAA CLO structured credit',
    mer: '0.40% mgmt fee',
    aum: '~$132M CAD',
    pageTitle: 'BAAA.TO ETF - Alpha Stacking',
    description:
      'Brompton Wellington Square AAA CLO ETF (BAAA.TO): actively managed portfolio of primarily AAA-rated collateralized loan obligation bonds, sub-advised by Wellington Square Advisors.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'BAAA is Brompton\'s actively managed portfolio of primarily <strong>AAA-rated CLO bonds</strong>, sub-advised by Wellington Square Advisors: structured credit income with low equity correlation in an ETF wrapper.',
    strategyParas: [
      'CLOs are floating-rate debt instruments backed by pools of broadly syndicated corporate loans. BAAA holds a minimum 75% in AAA-rated tranches, with the remainder down to BBB quality. The floating-rate coupon structure means distributions adjust with rates and the fund carries minimal duration risk, unlike traditional bond ETFs. Wellington Square selects CLOs across U.S., European, and Canadian markets, targeting monthly income currently running at roughly 4.75% annualized (CAD units).',
      'Because CLO tranches are complex structured instruments, spread and secondary-market liquidity risk can spike during credit stress even at the AAA level. The 0.40% management fee is the base cost; verify the full MER in the ETF Facts as operating expenses combine with the management fee to determine total cost. The fund also offers USD-denominated units (BAAA.U) for investors who want USD settlement.',
    ],
    pedigreeParas: ped(
      `Wellington Square Advisors Inc. is a Toronto-based independent credit advisory whose portfolio managers Jeff Sujitno (CPA, CA, CIM; 23 years credit experience) and Amar Dhanoya (CFA, MBA; 20 years credit experience) bring institutional CLO expertise across U.S., European, and Canadian leveraged loan markets. Wellington Square's total assets under management are not widely published, but the team's track record spans investment-grade and high-yield credit across the full capital structure.`,
      `Brompton Funds is a Toronto-based alternative asset manager overseeing approximately $3 billion across 19 TSX-listed closed-end and exchange-traded funds. The BAAA structure delegates active credit selection to Wellington Square while Brompton handles the ETF wrapper, distribution mechanics, and regulatory compliance. Brompton's broader lineup spans covered-call income, resource, and alternative credit strategies.`,
    ),
    outperfParas: [
      'Outperforms when <strong>investment-grade credit spreads are stable or tightening</strong>: AAA CLO tranches earn the floating coupon with low default risk and monthly distributions compound at a yield well above short-term government bonds, with no equity beta drag pulling the NAV.',
      'Underperforms when <strong>CLO secondary-market liquidity dries up</strong>: even AAA tranches can be marked to crisis prices well below their theoretical default-adjusted value when institutional buyers step back. Favorable tape is an orderly credit market with active CLO issuance and functioning structured-product bids, not a seized syndicated loan market.',
    ],
    officialUrl: 'https://www.bromptongroup.com/product/brompton-wellington-square-aaa-clo-etf/',
    officialLabel: 'Brompton Funds (BAAA)',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'BAAA.TO is a floating-rate AAA CLO income sleeve, intended to diversify traditional duration and equity risk rather than add directional market beta.'
        ),
      },
    },
  },

  cvd: {
    yahooSymbol: 'CVD.TO',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'CVD.TO - iShares Convertible Bond Index ETF',
    displayTicker: 'CVD',
    issuer: 'BlackRock Canada',
    inception: 'Jun 14, 2011',
    addedToSite: '2026-08-30',
    structure: 'Canadian convertible-bond index ETF',
    mer: '0.50%',
    aum: '~$126M CAD (Aug. 2026)',
    pageTitle: 'CVD.TO ETF - Alpha Stacking',
    description:
      'iShares Convertible Bond Index ETF (CVD.TO): Canadian convertible-bond exposure with monthly distributions.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'CVD is a <strong>Canadian convertible-bond sleeve</strong> that holds the small domestic convertibles market, pairing coupon income with <strong>embedded equity optionality</strong> rather than behaving like a broad aggregate-bond fund.',
    strategyParas: [
      'CVD tracks the FTSE Canada Convertible Bond Index, holding a concentrated pool of Canadian-dollar convertible bonds. Convertibles are corporate debt with an option to convert into the issuer\'s equity, so they can participate in an issuer\'s upside while retaining a claim ahead of common equity. That hybrid payoff is why CVD can diversify a bond alternative portfolio, but it is still exposed to corporate credit and equity stress.',
      'The portfolio had 21 holdings and an effective duration near one year in late August 2026. The short duration limits sensitivity to broad rate moves, but it does not eliminate downside: a concentrated issuer market, widening credit spreads, and a falling share price can all hurt at once. The monthly distribution should be viewed as portfolio income, not as a guaranteed yield.',
    ],
    pedigreeParas: ped(
      'BlackRock Asset Management Canada Limited manages CVD on the iShares platform, with BlackRock Institutional Trust Company, N.A. as sub-advisor. The fund launched in 2011 and gives Canadian investors listed access to an otherwise thin, dealer-driven convertible-bond market.',
      'This is a rules-based index ETF, not an active credit mandate. The FTSE Canada Convertible Bond Index applies issuer and industry limits, but a 21-security portfolio still carries meaningful issuer concentration. The low headline duration should not be confused with cash-like risk when the underlying companies face a credit or equity shock.'
    ),
    outperfParas: [
      'Outperforms when <strong>credit remains stable and the equity option appreciates</strong>: coupon income carries the position while improving issuer share prices make the conversion feature more valuable.',
      'Underperforms when <strong>credit spreads widen and equity optionality deflates</strong>: a risk-off tape can pressure both the bond claim and the embedded equity upside at once. Favorable tape: stable corporate credit with improving issuer fundamentals. Hostile tape: stressed corporate credit with falling issuer equities.',
    ],
    officialUrl:
      'https://www.blackrock.com/ca/investors/en/products/239435/ishares-convertible-bond-index-etf',
    officialLabel: 'iShares Canada (CVD)',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'CVD.TO tracks Canadian convertible bonds, combining corporate-bond carry with issuer-specific equity optionality. It is scored as a fixed-income return source rather than broad market beta.'
        ),
      },
    },
  },

  hfr: {
    yahooSymbol: 'HFR.TO',
    hubCategoryId: 'fixed-income',
    badge: 'Fixed income',
    h1Title: 'HFR.TO - Global X Active Ultra-Short Term Investment Grade Bond ETF',
    displayTicker: 'HFR',
    issuer: 'Global X Investments Canada Inc.',
    inception: 'Dec 12, 2010',
    addedToSite: '2026-09-16',
    structure: 'Actively managed ultra-short investment-grade corporate bond ETF',
    mer: '0.49%',
    aum: '~$663M CAD (Sep. 2026)',
    pageTitle: 'HFR.TO ETF - Alpha Stacking',
    description:
      'Global X Active Ultra-Short Term Investment Grade Bond ETF (HFR.TO): Canadian investment-grade corporate credit with interest-rate risk hedged to a duration below one year.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'HFR is an <strong>ultra-short investment-grade corporate bond</strong> ETF that uses interest-rate hedges to keep duration generally below one year. It is built for cash-plus income, not for capturing a broad bond-market rally.',
    strategyParas: [
      'HFR owns primarily Canadian investment-grade corporate bonds, with a smaller U.S. allocation that is hedged back to Canadian dollars. The manager uses interest-rate swaps to neutralize most rate exposure, so the portfolio earns corporate-credit carry while avoiding the duration profile of a conventional aggregate-bond fund.',
      'The hedge lowers sensitivity to government-yield moves, but it does not erase risk. Credit spreads can widen, issuer liquidity can deteriorate, and the swaps themselves add counterparty and implementation risk. A duration hedge is not a credit hedge.',
    ],
    pedigreeParas: ped(
      'Global X Investments Canada Inc. manages HFR, which began trading in December 2010. Fiera Capital Corporation is its sub-advisor, bringing an institutional Canadian fixed-income platform to an ETF that has accumulated roughly $663 million in assets as of September 2026.',
      'The fund is actively managed rather than index-tracking. Its 0.40% management fee and 0.49% reported MER are paid for credit selection and the interest-rate hedge, so its value proposition rests on delivering steadier income and lower rate sensitivity than a broad corporate-bond ETF.'
    ),
    outperfParas: [
      'Outperforms when <strong>short-term credit is stable and rates are volatile</strong>: the corporate coupon accrues while the duration hedge limits losses from rising government yields.',
      'Underperforms when <strong>short-term credit is stressed and rates are stable</strong>: widening spreads can overwhelm the coupon, while the short duration leaves little participation in a broad bond rally. Favorable tape: stable short-term credit and volatile rates. Hostile tape: stressed short-term credit and stable rates.',
    ],
    officialUrl: 'https://www.globalx.ca/product/hfr',
    officialLabel: 'Global X Canada (HFR)',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'HFR.TO is a duration-hedged, investment-grade corporate-credit sleeve. The alpha grade evaluates income delivery after fees against its short-duration fixed-income hurdle.'
        ),
      },
    },
  },

  rgbm: {
    yahooSymbol: 'RGBM.TO',
    hubCategoryId: 'return-stacked',
    badge: 'Return Stacked - 2x+',
    h1Title: 'RGBM.TO - Return Stacked® Global Balanced & Macro ETF',
    displayTicker: 'RGBM / RGBM.U',
    issuer: 'LongPoint / Return Stacked® ETFs Canada',
    inception: 'Feb 2025',
    addedToSite: '2026-04-17',
    structure: 'Return-stacked balanced + macro alternatives',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 100,
    mer: '0.85% + perf fee',
    aum: '~$33M CAD',
    pageTitle: 'RGBM.TO ETF - Alpha Stacking',
    description: 'Return Stacked® Global Balanced & Macro ETF (RGBM.TO), Canadian listing.',
    contentFormat: 'html',
    lede:
      'RGBM stacks a global balanced sleeve with a systematic macro sleeve: roughly a dollar of each type of exposure per dollar invested, via leverage and derivatives.',
    strategyParas: [
      'RGBM stacks a global balanced core (equities and investment-grade-style fixed income) with a systematic managed-futures book across rates, FX, and commodities. Capital efficiency comes from derivatives, so margin and leverage caps are central to understanding the return profile.',
      'The fund uses leverage and short positions in the macro sleeve. In stress, CAD versus USD exposure and exchange limits on futures both affect outcomes.',
    ],
    pedigreeParas: ped(
      `Return Stacked® Canada inherits the same intellectual lineage as the U.S. line (ReSolve / Newfound-style capital-efficiency research packaged for TSX investors via LongPoint as manager): narrow franchise, purpose-built slides, and advisor education rather than bank-branch distribution.`,
      `Sponsor scale is modest next to RBC iShares or BMO, but that keeps the product honest about capacity: you are buying a sleeve built for stacking, not a closet indexer with a macro sticker.`,
    ),
    outperfParas: [
      'Outperforms when global balanced beta grinds while futures sleeves harvest <strong>independent trends</strong>: dollar cycles, curve steepeners, or commodity shocks that do not move global equities in lockstep.',
      'Underperforms when <strong>correlations spike</strong> and both sleeves de-risk into the same liquidity hole; favorable tape is persistent macro trends with functioning futures markets, not simultaneous crashes in stocks and bonds with vol targeting cutting exposure late.',
    ],
    officialUrl: 'https://returnstackedetfs.ca/rgbm-global-balanced-macro-etf/',
    officialLabel: 'Return Stacked ETFs Canada (RGBM)',
  },

  mgeg: {
    yahooSymbol: 'MGEG.TO',
    betaBenchmarkSymbol: 'XWD.TO',
    hubCategoryId: 'return-stacked',
    badge: 'Return Stacked - Lower Leverage',
    h1Title: 'MGEG.TO - Mackenzie Global Equity & Gold Overlay ETF',
    displayTicker: 'MGEG',
    issuer: 'Mackenzie Investments',
    inception: 'Oct 1, 2026',
    addedToSite: '2026-10-12',
    structure: 'Active global equity + 50% gold-futures overlay',
    capitalBucketExposurePct: 100,
    alphaBucketExposurePct: 50,
    mer: '1.15% mgmt fee',
    aum: '~$4M CAD (Oct. 2026)',
    pageTitle: 'MGEG.TO ETF - Alpha Stacking',
    description:
      'Mackenzie Global Equity & Gold Overlay ETF (MGEG.TO): active global equities with a 50% notional gold-futures overlay.',
    contentFormat: 'html',
    lede:
      'MGEG holds a fully invested, actively managed <strong>global equity</strong> portfolio and adds a <strong>50% notional gold-futures overlay</strong>, keeping the equity sleeve intact while adding a measured hard-asset allocation through derivatives.',
    strategyParas: [
      'The core is a discretionary global equity portfolio. On top, the fund holds a strategic 50% notional gold-futures overlay, producing roughly 150% gross exposure without selling equities to fund a physical-gold allocation. The overlay follows a CAD-hedged gold-futures reference, so gold return, futures roll, collateral yield, and currency hedge all matter alongside the stock book.',
      'This is not a balanced fund with a gold allocation carved out of equities. It is a capital-efficient stack, which means the gold sleeve can help when its drivers differ from global equities but can also add losses when both legs struggle. The 1.15% management fee is material beside broad global-equity ETFs, and the fund is new and small, so use limit orders and watch spreads.',
    ],
    pedigreeParas: ped(
      'MGEG is managed by Mackenzie\'s Multi-Asset Strategies Team, led by Nelson Arruda. The 20-person team manages about $48 billion across multi-asset, equity, and alternative mandates, and Arruda previously ran active commodities portfolios at CPP Investments, relevant experience for a gold-futures overlay.',
      'Mackenzie Investments reported approximately $270 billion in assets under management at Aug. 31, 2026 and sits within the IGM Financial and Power Corporation group. That gives a new $4 million ETF institutional operating support, although secondary-market liquidity will still be determined by MGEG\'s own trading volume and creations.',
    ),
    outperfParas: [
      'Outperforms when global equity returns remain healthy while gold diversifies the portfolio, especially when falling real yields, a softer U.S. dollar, or policy stress support bullion without forcing a broad liquidation of risk assets.',
      'Underperforms when equities and gold fail together, or when the gold overlay drags through a strong equity tape. Hostile tape: <strong>rising real yields and a stronger U.S. dollar</strong>. Favorable tape: <strong>falling real yields and a weaker U.S. dollar</strong>.',
    ],
    officialUrl:
      'https://www.mackenzieinvestments.com/en/products/etfs/mackenzie-global-equity-gold-overlay-etf-mgeg',
    officialLabel: 'Mackenzie Investments (MGEG)',
  },

  onec: {
    yahooSymbol: 'ONEC.TO',
    hubCategoryId: 'premia-systematic-alternatives',
    badge: 'Premia and systematic alternatives',
    h1Title: 'ONEC.TO - Accelerate OneChoice Alternative Multi-Asset Fund',
    displayTicker: 'ONEC',
    issuer: 'Accelerate Financial Technologies',
    inception: 'Jan 27, 2021',
    addedToSite: '2026-04-17',
    structure: 'Multi-asset alternatives fund-of-funds',
    mer: '~1.2%',
    aum: '~$95M CAD',
    pageTitle: 'ONEC.TO ETF - Alpha Stacking',
    description: 'Accelerate OneChoice Alternative Multi-Asset Fund (ONEC.TO).',
    contentFormat: 'html',
    lede:
      'ONEC is a single-ticket multi-alternative sleeve: credit, macro, long/short equity, and real-asset exposures in one fund.',
    strategyParas: [
      'ONEC is a fund-of-alternatives: sleeves span credit, macro, long/short equity, and real assets. The 0.20% management fee is the wrapper cost; the underlying funds carry their own fees. *Fee note: 0.20% management fee, plus the fees of the underlying ETFs/funds it holds.',
      'Because sleeves can share macro sensitivities, “diversified alts” can still correlate in CAD risk-off episodes. Modeling simultaneous equity, credit, and liquidity shocks gives a more realistic stress picture than assuming negative TSX beta.',
    ],
    pedigreeParas: fb.ACCELERATE_FINANCIAL_TECHNOLOGIES_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>at least one sleeve is clearly earning</strong>: credit dislocation trades, macro trends, or long/short dispersion, while others tread water, so the blended correlation to 60/40 actually falls.',
      'Underperforms when every alt sleeve faces <strong>hostile funding markets</strong> at once; favorable tape is rich dispersion with functioning leverage in underlyings, not synchronized deleveraging.',
    ],
    officialUrl: 'https://accelerateshares.com/investment-solutions/onec/',
    officialLabel: 'Accelerate (ONEC)',
  },

  pfaa: {
    yahooSymbol: 'PFAA.TO',
    hubCategoryId: 'premia-systematic-alternatives',
    badge: 'Premia and systematic alternatives',
    h1Title: 'PFAA.TO - Picton Mahoney Multi-Strategy Alpha Alternative Fund ETF',
    displayTicker: 'PFAA',
    issuer: 'Picton Mahoney',
    inception: 'May 3, 2022',
    addedToSite: '2026-04-17',
    structure: 'Multi-strategy alpha alternatives',
    mer: '0.95% + perf fee',
    aum: '~$78M CAD',
    pageTitle: 'PFAA.TO ETF - Alpha Stacking',
    description: 'Picton Mahoney multi-strategy alpha alternatives ETF (PFAA.TO).',
    contentFormat: 'html',
    lede:
      'PFAA packages Picton Mahoney’s multi-strategy alpha process (long/short, relative value, and macro sleeves) in an ETF structure.',
    strategyParas: [
      'PFAA is Picton’s multi-strat sleeve in ETF form: internal capital rotates between long/short equity, relative-value credit, and macro books as risk budgets change, so monthly factsheets matter more than a one-page marketing summary.',
      'Performance fees and higher MER stacks versus plain beta are explicit tradeoffs; compare net-of-fee outcomes to owning separate Picton sleeves if you care about fee attribution. *Fee note: 0.95% management fee plus 20% performance fee above a 2% hurdle rate.',
    ],
    pedigreeParas: fb.PICTON_MAHONEY_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>sleeves diversify each other</strong>: macro trends paying while equity long/short harvests dispersion, or credit RV working while equities chop.',
      'Underperforms when <strong>every sleeve pays for the same macro shock</strong> (liquidity, leverage, correlation to one); favorable tape is at least one clean trend or spread environment, not universal calm.',
    ],
    officialUrl:
      'https://casl.pictonmahoney.com/en/Solutions/Fortified-Alternative-Funds-Solutions.aspx',
    officialLabel: 'Picton Mahoney (Fortified alternatives, PFAA)',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'PFAA.TO combines long/short equity, relative-value credit, and macro sleeves, making it an alternatives return source rather than a broad equity allocation.'
        ),
      },
    },
  },

  pmm: {
    yahooSymbol: 'PMM.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'premia-systematic-alternatives',
    badge: 'Premia and systematic alternatives',
    h1Title: 'PMM.TO - Purpose Multi-Strategy Market Neutral Fund',
    displayTicker: 'PMM',
    issuer: 'Purpose Investments',
    inception: 'c. 2014',
    addedToSite: '2026-05-20',
    structure: 'Systematic multi-asset market neutral (long/short)',
    mer: '0.95%',
    aum: '$8M CAD',
    pageTitle: 'PMM.TO ETF - Alpha Stacking',
    description: 'Purpose Multi-Strategy Market Neutral Fund (PMM.TO): systematic long/short across equity, FX, rates, and commodities.',
    contentFormat: 'html',
    lede:
      'PMM is a systematic <strong>market-neutral</strong> fund that runs long/short positions across equities, currencies, commodities, and interest rates, targeting value, carry, and momentum premia with no net directional bias.',
    strategyParas: [
      'Sub-advised by Neuberger Berman Canada (PM: Frank Maeba), PMM uses quantitative signal selection to go long and short across four asset classes simultaneously. The portfolio targets factor premia (value, carry, momentum) in each market independently, which means exposure is diversified by signal type and asset class rather than by geography or sector.',
      'Because the fund is designed to be market-direction independent, it carries less equity beta than most long/short funds. No performance fee is charged, which is unusual in this category. At roughly $8M CAD AUM and low secondary-market volume, use limit orders and check the bid/ask spread before trading — the underlying strategy is sound but the wrapper is illiquid.',
    ],
    pedigreeParas: ped(
      `Purpose Investments is a Canadian ETF innovator with a broad lineup of alternatives and thematic strategies. For PMM, the active management is delegated to Neuberger Berman Canada, the domestic arm of Neuberger Berman, a firm founded in 1939 that manages approximately $460 billion USD globally across equities, fixed income, and alternatives.`,
      `Frank Maeba leads the Canadian systematic strategies team at Neuberger Berman Canada. The no-performance-fee structure and daily liquidity are deliberate design choices, positioning PMM closer to a rules-based factor product than a hedge fund in a wrapper.`,
    ),
    outperfParas: [
      'Outperforms when <strong>factor premia are wide and persistent</strong> across multiple asset classes simultaneously: value spreads in equities, carry in FX, trend in commodities, and momentum in rates all paying at once creates the ideal diversified signal environment.',
      'Underperforms in <strong>synchronised factor drawdowns</strong> when risk-off liquidity events compress spreads across all signals at the same time; favorable tape is a divergent macro environment with genuine cross-asset dispersion, not a single correlated shock.',
    ],
    officialUrl: 'https://www.purposeinvest.com/funds/purpose-multi-strategy-market-neutral-fund',
    officialLabel: 'Purpose Investments (PMM)',
  },

  pfae: {
    yahooSymbol: 'PFAE.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'PFAE.TO - PICTON Long Short Equity (130/30) Alternative Fund ETF',
    displayTicker: 'PFAE',
    issuer: 'Picton Mahoney Asset Management',
    inception: 'Jul 16, 2019',
    addedToSite: '2026-05-05',
    structure: '130/30 Canadian long/short equity',
    mer: '0.95% + perf fee',
    aum: '~$36M CAD',
    pageTitle: 'PFAE.TO ETF - Alpha Stacking',
    description:
      'PICTON Long Short Equity (130/30) Alternative Fund ETF (PFAE.TO): active Canadian 130/30 long/short equity, ~100% net market exposure.',
    contentFormat: 'html',
    lede:
      'PFAE is a Canadian <strong>130% long / 30% short</strong> equity ETF: about <strong>100% net</strong> market exposure with extra long positions partly funded by a short book, in one listed fund from Picton Mahoney.',
    strategyParas: [
      'The fund runs an active extension on Canadian stocks: more long notional than a broad market core, with shorts to help fund it, while keeping net exposure close to a full equity allocation. Current limits, concentration, and fees are in the ETF Facts and prospectus on the issuer site.',
      'Shorting adds borrow cost, dividend effects, and squeeze risk when the market moves together. There is a management fee plus a performance fee above a hurdle. The chart on this page uses <strong>XSP.TO</strong> (CAD-hedged S&amp;P 500) only as a beta benchmark, not as a match for Canadian stock selection.',
    ],
    pedigreeParas: fb.PICTON_MAHONEY_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>TSX dispersion rewards stock picking</strong>: longs and shorts diverge on earnings quality and balance-sheet strength while net exposure stays near full equity.',
      'Underperforms when <strong>macro shocks line up Canadian betas</strong> and shorts get expensive or crowded, or when <strong>short squeezes</strong> lift heavily shorted names. Favorable tape is orderly credit, workable borrow, and leadership spreads between sectors, not a single-theme melt-up.',
    ],
    officialUrl:
      'https://casl.pictonmahoney.com/en/Solutions/Fortified-Alternative-Funds-Solutions.aspx',
    officialLabel: 'Picton Mahoney (PFAE)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'PFAE targets a 130% long / 30% short Canadian equity book with roughly full-market net exposure. The capital line scores that sleeve versus a CAD-hedged S&P 500 proxy (XSP.TO) under the site framework.'
        ),
      },
    },
  },

  zlb: {
    yahooSymbol: 'ZLB.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'ZLB.TO - BMO Low Volatility Canadian Equity ETF',
    displayTicker: 'ZLB',
    issuer: 'BMO Asset Management',
    inception: 'Oct 2011',
    addedToSite: '2026-04-17',
    mer: '0.35%',
    aum: '~$5.9B CAD',
    pageTitle: 'ZLB.TO ETF - Alpha Stacking',
    description: 'BMO Low Volatility Canadian Equity ETF (ZLB.TO).',
    contentFormat: 'html',
    lede:
      'ZLB is a Canadian <strong>value and defensive equity</strong> sleeve: a rules-based portfolio of TSX names selected for low historical volatility, which in practice means cheaper, cash-generative businesses (banks, utilities, staples) rather than the index\'s resource and momentum leadership.',
    strategyParas: [
      'BMO\'s index ranks TSX-listed stocks for historical beta and volatility, then weights toward the calmer cohort. The result is a structural tilt toward regulated utilities, staples, and large financials, sectors that trade on dividend yield and book value rather than growth multiples, which is the same set of names a value screen tends to surface.',
      'This value/defensive tilt underperforms speculative TSX rallies where small-cap resource names squeeze; read methodology for sector caps and rebalance frequency to understand turnover.',
    ],
    pedigreeParas: ped(
      `BMO ETFs are among Canada's largest third-party issuers; ZLB's ~$6B scale means tight spreads, deep creation/redemption, and index governance backed by a major bank balance sheet.`,
      `BMO Financial Group reported company-wide AUM of about CDN $507 billion at Oct. 31, 2025. That is bank-scale infrastructure behind a factor sleeve that still behaves differently than BMO's cap-weight flagship products.`,
    ),
    outperfParas: [
      'Outperforms when <strong>investors rotate into cheap, cash-generative names</strong>: defensives and value lead during TSX ranges, credit worries, or late-cycle rotations out of high-beta commodity exposure.',
      'Underperforms in <strong>commodity or liquidity rallies</strong> where growth and resource beta are rewarded over book value; favorable tape is value leadership or risk-off tone, not every cyclical upswing.',
    ],
    officialUrl:
      'https://www.bmoetfs.ca/etfs/zlb-bmo-low-volatility-canadian-equity-etf',
    officialLabel: 'BMO ETFs (ZLB)',
  },

  eit: {
    yahooSymbol: 'EIT-UN.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor-active',
    badge: 'Active income',
    h1Title: 'EIT.UN - Canoe EIT Income Fund',
    displayTicker: 'EIT.UN',
    issuer: 'Canoe Financial',
    inception: 'Aug 7, 1997',
    addedToSite: '2026-08-30',
    structure: 'Closed-end actively managed income fund',
    mer: '1.1% management fee',
    aum: '~$3.1B CAD (Jan. 2025)',
    pageTitle: 'EIT.UN ETF - Alpha Stacking',
    description:
      'Canoe EIT Income Fund (EIT.UN): actively managed closed-end income fund with monthly distributions.',
    contentFormat: 'html',
    chartHeadingLabel: 'total return',
    lede:
      'EIT.UN is a <strong>closed-end income fund</strong> that runs an actively managed book of equities and other income-producing securities, targeting <strong>monthly distributions and NAV growth</strong> rather than a rules-based dividend index.',
    strategyParas: [
      'EIT holds income-generating and capital-growth securities across sectors and market capitalizations. The mandate can combine common equity, preferred shares, debt, and related instruments, so it is an active allocation vehicle, not a plain Canadian dividend ETF. The fund may borrow up to 20% of total assets, which lifts both the income engine and drawdown risk.',
      'The monthly cash distribution is a policy choice, not a coupon. Canoe says it can be supported by dividends, interest, realized and unrealized gains, and return of capital. Read the annual tax breakdown and the fund\'s market-price discount or premium to NAV before treating the stated distribution rate as investment yield.',
    ],
    pedigreeParas: ped(
      'Canoe Financial has managed EIT since Robert Taylor became portfolio manager in July 2013. The fund began in 1997 and reported about $3.1 billion in total assets in January 2025, making it one of Canada\'s larger closed-end income funds.',
      'This is a closed-end trust, not an open-end ETF. Units trade at a market price and Canoe offers an annual capped redemption of up to 10% of outstanding units at 95% of NAV. That structure can leave a persistent discount or premium to NAV, and permitted borrowing makes its distribution mandate a capital-allocation decision, not a passive index result.'
    ),
    outperfParas: [
      'Outperforms when <strong>equity income compounds and the discount narrows</strong>: the active portfolio earns dividends and gains while investors reward its distribution policy, adding market-price appreciation above underlying NAV movement.',
      'Underperforms when <strong>equity income disappoints and the discount widens</strong>: an equity selloff, weaker gains, or lost appetite for closed-end income vehicles can hit both NAV and the market-price discount. Favorable tape: active equity income with a stable or narrowing discount. Hostile tape: falling equity income with a widening discount.',
    ],
    officialUrl: 'https://www.canoefinancial.com/eit-income-fund',
    officialLabel: 'Canoe Financial (EIT.UN)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'EIT.UN is Canoe\'s actively managed closed-end income fund, holding a diversified book of income-generating and capital-growth securities with permitted leverage. Capital efficiency grades its equity-like return against the CAD-hedged S&P 500 proxy (XSP.TO).'
        ),
      },
    },
  },

  fcmo: {
    yahooSymbol: 'FCMO.NE',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'FCMO - Fidelity U.S. Momentum ETF',
    displayTicker: 'FCMO / FCMO-U',
    issuer: 'Fidelity Investments Canada',
    inception: 'Jun 5, 2020',
    addedToSite: '2026-05-20',
    structure: 'Rules-based U.S. large-cap momentum factor',
    mer: '0.38%',
    aum: '~$2.2B CAD',
    pageTitle: 'FCMO ETF - Alpha Stacking',
    description: 'Fidelity U.S. Momentum ETF (FCMO): single-factor U.S. equity momentum in a Canadian-listed wrapper.',
    contentFormat: 'html',
    lede:
      'FCMO tracks the Fidelity Canada U.S. Momentum Index: a rules-based, <strong>single-factor</strong> sleeve that tilts a 100-stock portfolio toward U.S. large caps exhibiting strong positive momentum signals, rebalanced quarterly.',
    strategyParas: [
      'The index selects and weights U.S. large-cap names scoring highest on proprietary momentum signals developed by Fidelity Product Services. Quarterly rebalancing captures medium-term trend persistence while limiting turnover; at 100 holdings the portfolio is concentrated enough that sector-level momentum tilts dominate cap-weight differences.',
      'Momentum factor funds rotate hard when leadership shifts: expect above-average concentration in whatever sector drove the prior quarter, plus sharp reversals when macro catalysts cause rapid re-rankings. Geode Capital Management (sub-advisor) runs the index implementation with its $1.9 trillion systematic execution infrastructure.',
    ],
    pedigreeParas: ped(
      `Fidelity Investments Canada is the domestic arm of Fidelity, one of the world's largest privately held asset managers. Fidelity Canada manages around $380 billion (April 2026), giving it institutional distribution reach and deep ETF operational infrastructure in the Canadian market.`,
      `The portfolio manager is Geode Capital Management, the systematic asset manager spun out of Fidelity in 2001 that now manages $1.9 trillion in AUM (March 2026) across equity indices, options, and systematic strategies. Geode's mandate here is efficient index implementation, not discretionary stock selection.`,
    ),
    outperfParas: [
      'Outperforms when <strong>price trends persist</strong> across U.S. equity sectors: strong-momentum names keep outrunning laggards through earnings cycles and macro follow-through, particularly in trending tech or energy leadership environments.',
      'Underperforms in <strong>sharp reversals or factor rotations</strong> where last quarter\'s leaders become this quarter\'s crowded exits; favorable tape is one-directional sector leadership, not the abrupt rotation where momentum\'s exposure becomes its biggest liability.',
    ],
    officialUrl: 'https://www.fidelity.ca/en/products/etfs/fcmo/',
    officialLabel: 'Fidelity Canada (FCMO)',
  },

  fccm: {
    yahooSymbol: 'FCCM.NE',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor',
    badge: 'Factor',
    h1Title: 'FCCM - Fidelity Canadian Momentum ETF',
    displayTicker: 'FCCM / FCCM-U',
    issuer: 'Fidelity Investments Canada',
    inception: 'Jun 5, 2020',
    addedToSite: '2026-05-20',
    structure: 'Rules-based Canadian large-cap momentum factor',
    mer: '0.38%',
    aum: '~$1.1B CAD',
    pageTitle: 'FCCM ETF - Alpha Stacking',
    description: 'Fidelity Canadian Momentum ETF (FCCM): single-factor Canadian equity momentum in a listed wrapper.',
    contentFormat: 'html',
    lede:
      'FCCM tracks the Fidelity Canada Canadian Momentum Index: a rules-based, <strong>single-factor</strong> sleeve of 100 Canadian large-cap names ranked on positive momentum signals, rebalanced quarterly.',
    strategyParas: [
      'The index selects stocks from the Canadian large-cap universe scoring highest on proprietary momentum signals developed by Fidelity Product Services. Quarterly rebalancing aims to capture medium-term trend persistence while managing turnover. At 100 holdings the portfolio is concentrated enough that sector-level leadership tilts dominate any individual stock moves.',
      'Momentum is a self-correcting factor: it tends to work until it doesn\'t, and rotations in Canadian equity (from energy to financials, or resources to industrials) can flip the portfolio\'s sector weight sharply at each rebalance. <strong>Note:</strong> Yahoo Finance data for FCCM.NE begins after the Cboe Canada migration; the on-page chart reflects partial history. Full returns since the June 2020 inception are at Fidelity Canada.',
    ],
    pedigreeParas: ped(
      `Fidelity Investments Canada manages around $380 billion CAD (April 2026), giving it institutional distribution and operational depth. The FCCM index is proprietary to Fidelity Product Services, so index methodology is disclosed in prospectus and ETF Facts documents rather than a third-party provider.`,
      `Portfolio management is delegated to Geode Capital Management, the systematic manager Fidelity spun out in 2001 and which now runs $1.9 trillion (March 2026) across equity indices and systematic strategies. Geode's mandate is efficient implementation, not active stock selection.`,
    ),
    outperfParas: [
      'Outperforms when <strong>Canadian equity sector leadership persists</strong> quarter over quarter: resource rallies that compound, financial sector runs, or industrial cycles where winners keep winning into the next rebalance.',
      'Underperforms when <strong>sector leadership reverses abruptly</strong>, crowding last quarter\'s winners into this quarter\'s exits; favorable tape is one-directional domestic leadership with follow-through, not the sudden rotation where prior momentum becomes concentrated risk.',
    ],
    officialUrl: 'https://www.fidelity.ca/en/products/etfs/fccm/',
    officialLabel: 'Fidelity Canada (FCCM)',
  },

  finn: {
    yahooSymbol: 'FINN.NE',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor-momentum',
    badge: 'Factor',
    h1Title: 'FINN.NE - Fidelity Global Innovators ETF',
    displayTicker: 'FINN / FINN.U',
    issuer: 'Fidelity Investments Canada',
    inception: 'May 19, 2023',
    addedToSite: '2026-08-14',
    structure: 'Active concentrated global innovation equity',
    mer: '1.09%',
    aum: '~$3.0B CAD',
    pageTitle: 'FINN.NE ETF - Alpha Stacking',
    description:
      'Fidelity Global Innovators ETF (FINN.NE): concentrated, actively managed global equity sleeve run by Mark Schmehl, benchmarked to the Nasdaq Composite.',
    contentFormat: 'html',
    lede:
      'FINN is Mark Schmehl\'s <strong>concentrated, actively managed</strong> global equity book: high-conviction bets on disruptive, innovative companies across market caps, benchmarked to the Nasdaq Composite rather than a broad global index.',
    strategyParas: [
      'Schmehl runs a flexible, high-turnover process: he leans into companies with improving fundamentals or accelerating growth expectations, drawing on Fidelity\'s global research bench across developed and emerging markets, small- to large-cap, and select private names. The fund benchmarks to the Nasdaq Composite, not MSCI World, which signals the growth and technology center of gravity. As of mid-2026 the top ten holdings (Amazon, Nvidia, Microsoft, Apple, TSMC, Alphabet, Intel, SK Hynix, AppLovin) run about 57% of the portfolio, with Information Technology alone near half the book.',
      'This is a momentum-tilted, high-conviction strategy, not a diversified core holding: concentration in a handful of semiconductor and platform names means single-stock earnings misses can move the fund meaningfully, and the process favors names already re-rating higher over statistically cheap laggards. The 1.09% MER prices in active management and Schmehl\'s trading cadence versus a passive index sleeve.',
    ],
    pedigreeParas: ped(
      `Mark Schmehl has run the Global Innovators strategy since its November 2017 mutual-fund inception (the ETF series launched May 2023 as a listed share class of the same mandate), delivering roughly 22% annualized since inception through early 2026, with 2022's -30% drawdown a reminder that the same momentum bias that drives outperformance in strong markets amplifies losses when growth and tech sell off together. Schmehl joined Fidelity in 1999, holds an MBA from Columbia and a CFA charter, and was Investment Executive's 2017 Mutual Fund Manager of the Year.`,
      `Fidelity Investments Canada ULC reported roughly $413 billion CAD in assets under management as of July 2026, giving the fund deep operational and research infrastructure behind a single-manager, high-conviction mandate. That scale supports execution and liquidity, but the return stream itself lives and dies with Schmehl's stock-picking, not index replication.`,
    ),
    outperfParas: [
      'Outperforms when <strong>growth and innovation names are re-rating higher</strong>: AI capex cycles, semiconductor upcycles, and platform-company earnings beats reward a concentrated book that leans into improving fundamentals and momentum rather than waiting for cheap valuations.',
      'Underperforms in <strong>sharp growth-to-value rotations</strong> or broad tech drawdowns, where concentrated momentum names fall together and high turnover cannot rotate out fast enough; favorable tape is a trending growth environment with follow-through, not a choppy or recessionary tape that punishes crowded winners.',
    ],
    officialUrl: 'https://www.fidelity.ca/en/products/etfs/finn/',
    officialLabel: 'Fidelity Canada (FINN)',
  },

  tec: {
    yahooSymbol: 'TEC.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'factor-momentum',
    badge: 'Factor',
    h1Title: 'TEC.TO - TD Global Technology Leaders Index ETF',
    displayTicker: 'TEC',
    issuer: 'TD Asset Management',
    inception: 'May 7, 2019',
    addedToSite: '2026-08-26',
    structure: 'Global technology sector equity index ETF',
    mer: '0.39%',
    aum: '~$5.0B CAD',
    pageTitle: 'TEC.TO ETF - Alpha Stacking',
    description:
      'TD Global Technology Leaders Index ETF (TEC.TO): Canadian-listed global technology equity exposure.',
    contentFormat: 'html',
    lede:
      'TEC is a Canadian-listed <strong>global technology equity</strong> ETF. It is a concentrated sector-beta sleeve, not a broad-market core: U.S. mega-cap technology is the center of gravity.',
    strategyParas: [
      'TEC tracks the Solactive Global Technology Leaders Index, holding global mid- and large-cap companies tied to technology. It owns a broad set of names, but the economic bet remains concentrated in technology earnings, AI capital expenditure, semiconductor cycles, and long-duration growth multiples.',
      'The CAD trading line does not turn this into a Canadian equity fund. TD reports that the portfolio is predominantly U.S. equity, with a smaller international allocation. That makes TEC useful when you deliberately want global technology leadership, but it overlaps heavily with the largest growth companies already present in broad U.S. and global equity funds.',
    ],
    pedigreeParas: ped(
      'TD Asset Management runs TEC as a passive index mandate. The fund launched in 2019, has roughly $5.0B CAD in assets, and is managed within TDAM\'s passive-investing platform rather than by a single-stock manager.',
      'The listed Canadian wrapper offers CAD trading and registered-account eligibility, but the underlying exposure is global technology equities. The relevant implementation risks are sector concentration, valuation sensitivity, and trading costs, not manager discretion.'
    ),
    outperfParas: [
      'Favorable tape: <strong>persistent technology leadership</strong>, where AI investment, semiconductor demand, and platform-company earnings keep compounding faster than the broad market. In that environment, TEC\'s structural concentration is an advantage rather than a diversification problem.',
      'Hostile tape: <strong>a sharp duration-led reversal</strong>, where real yields rise, growth multiples compress, or leadership rotates toward value, energy, and financials. The same mega-cap clustering that drives upside can make TEC fall with the rest of the technology complex.',
    ],
    officialUrl:
      'https://www.td.com/ca/en/asset-management/funds/solutions/etfs/fundcard?fundId=7113',
    officialLabel: 'TD Asset Management (TEC)',
  },

  atsx: {
    yahooSymbol: 'ATSX.TO',
    betaBenchmarkSymbol: 'XSP.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'ATSX.TO - Accelerate Canadian Long Short Equity Fund',
    displayTicker: 'ATSX',
    issuer: 'Accelerate Financial Technologies',
    inception: 'May 10, 2019',
    addedToSite: '2026-04-17',
    structure: 'Quantitative long/short equity (150/50)',
    mer: '0.00% + perf fee',
    aum: '~$42M CAD',
    pageTitle: 'ATSX.TO ETF - Alpha Stacking',
    description: 'Accelerate Canadian Long Short Equity Fund (ATSX.TO).',
    contentFormat: 'html',
    lede:
      'ATSX runs a quantitative 150/50 Canadian long/short sleeve vs. the S&P/TSX 60, with directional hedge-fund-style exposure in an ETF.',
    strategyParas: [
      'The fund runs about 150% long and 50% short versus S&P/TSX 60 names. Systematic signals pick leaders and laggards inside the benchmark, so factor tilts can cluster in banks, energy, and rails when the model chases the same macro environment.',
      'Leverage magnifies both alpha and model error; verify current gross/net in ETF Facts because a 150/50 template still carries meaningful equity beta through the long sleeve. *Fee note: 0% management fee; performance fee is 50% of outperformance above the S&P/TSX 60 index.',
    ],
    pedigreeParas: fb.ACCELERATE_FINANCIAL_TECHNOLOGIES_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>TSX60 dispersion is high</strong>: stock-specific earnings revisions matter more than WTI alone, and factor signals cleanly separate quality from junk inside the benchmark.',
      'Underperforms when everything trades as <strong>one macro beta</strong> (commodity + rates shock) and short books pay borrow while longs re-rate down together, or when <strong>short squeezes</strong> hit names the model is short.',
    ],
    officialUrl: 'https://accelerateshares.com/investment-solutions/atsx/',
    officialLabel: 'Accelerate (ATSX)',
  },

  pfls: {
    yahooSymbol: 'PFLS.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'PFLS.TO - Picton Mahoney Fortified Long Short Alternative Fund ETF',
    displayTicker: 'PFLS',
    issuer: 'Picton Mahoney',
    inception: 'Jul 15, 2020',
    addedToSite: '2026-04-17',
    structure: 'Global long/short equity alternatives',
    mer: '0.95% + perf fee',
    aum: '~$62M CAD',
    pageTitle: 'PFLS.TO ETF - Alpha Stacking',
    description: 'Picton Mahoney Fortified Long Short Alternative Fund ETF (PFLS.TO).',
    contentFormat: 'html',
    lede:
      'Global long/short equity with moderate net exposure from Picton: Fortified risk budgeting in an ETF wrapper.',
    strategyParas: [
      'Long book leans resilient growers and quality cyclicals; shorts fund factor and single-name hedges. You keep meaningful equity risk, just damped next to 100% long TSX or ACWI.',
      'Global book means FX and session risk. Check the docs for how much USD/EUR is hedged back to CAD. *Fee note: 0.95% management fee plus 20% performance fee above a 2% hurdle rate.',
    ],
    pedigreeParas: fb.PICTON_MAHONEY_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>pair trades earn</strong> and macro stress punishes plain long equity, with enough dispersion between sectors and names that balance-sheet work pays in calm credit.',
      'Underperforms in <strong>correlation spikes</strong> where shorts and longs re-rate together, or when <strong>short squeezes</strong> punish crowded shorts. Favorable tape is dispersion-rich global equities, not single-factor melt-ups.',
    ],
    officialUrl:
      'https://casl.pictonmahoney.com/en/Solutions/Fortified-Alternative-Funds-Solutions.aspx',
    officialLabel: 'Picton Mahoney (Fortified alternatives, PFLS)',
  },

  tgaf: {
    yahooSymbol: 'TGAF.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'TGAF.TO - Tralucent Global Alt (Long/Short) Equity Fund ETF',
    displayTicker: 'TGAF',
    issuer: 'Tralucent Asset Management',
    inception: 'Nov 2023',
    addedToSite: '2026-04-17',
    structure: 'Global long/short equity alternatives',
    mer: '1.0%',
    aum: '~$75M+ CAD',
    pageTitle: 'TGAF.TO ETF - Alpha Stacking',
    description: 'Tralucent Global Alt (Long/Short) Equity Fund ETF (TGAF.TO).',
    contentFormat: 'html',
    lede:
      'TGAF is a global long/short equity ETF, roughly 100% long and ~40% short across 200+ names, benchmarked to MSCI ACWI NR (CAD).',
    strategyParas: [
      'TGAF runs a diversified global book: bottom-up longs across regions, shorts funding factor and single-name hedges, with room for options per alternative-fund rules. Gross near 140% notional is intentional engineering, not accidental drift.',
      'Because TGAF is Class E of a pooled trust that also has mutual fund series, flows in those channels can affect cash balances and transaction costs for ETF unitholders.',
    ],
    pedigreeParas: ped(
      `TGAF’s ETF units are Class E of the same long/short pooled trust Tralucent has run since March 2020. OM, mutual-fund, and ETF series sit on one portfolio, not a parallel book with a different sleeve.`,
      `Launch materials cited ~$55M as <strong>firm</strong> AUM, not this fund’s NAV. All unit classes share one book; use Fund Facts or statements for today’s size.`,
    ),
    outperfParas: [
      'Outperforms when <strong>global dispersion is wide enough</strong> that a 200-name book can short crowded winners and buy neglected quality without every leg sharing the same macro beta.',
      'Underperforms when <strong>every region sells off together</strong>, overwhelming stock picking, or when <strong>short squeezes</strong> lift crowded shorts. Favorable tape is idiosyncratic earnings cycles with functioning short locates, not synchronized central-bank hiking.',
    ],
    officialUrl: 'https://tralucent.ca/about-the-etf/',
    officialLabel: 'Tralucent (TGAF)',
  },

  dglm: {
    yahooSymbol: 'DGLM.TO',
    hubCategoryId: 'global-macro',
    badge: 'Global macro',
    h1Title: 'DGLM.TO - Desjardins Global Macro ETF',
    displayTicker: 'DGLM',
    issuer: 'Desjardins Global Asset Management',
    inception: 'Aug 28, 2025',
    addedToSite: '2026-04-17',
    structure: 'Systematic global macro alternatives',
    mer: '0.9%',
    aum: '~$32M CAD',
    pageTitle: 'DGLM.TO ETF - Alpha Stacking',
    description: 'Desjardins Global Macro ETF (DGLM.TO).',
    contentFormat: 'html',
    lede:
      'Desjardins lists it; Graham Capital runs the systematic global-macro book across equities, rates, commodities, and currencies.',
    strategyParas: [
      'Futures and forwards across rates, FX, commodities, and some equity beta. Weights can swing month to month as signals change.',
      'The fund uses leverage and shorts on macro instruments. Exposure bands and default hedging shift with the model.',
    ],
    pedigreeParas: ped(
      `Desjardins Global Asset Management sits inside one of Canada’s largest cooperative groups; Desjardins Group reported about $123 billion in AUM at Dec. 31, 2025. That is real ops muscle behind a small listed sleeve.`,
      `Graham is a Connecticut macro/CTA shop. You get that research engine on a TSX ticker, with Desjardins as manager and Graham as sub-adviser.`,
    ),
    outperfParas: [
      'Outperforms when <strong>macro variables diverge</strong>: curve steepeners, dollar trends, commodity shocks, with enough persistence that systematic sleeves earn after fees.',
      'Underperforms in <strong>whipsaw macro</strong> where signals flip quickly; favorable tape is clean trends with liquid futures, not single-meeting Fed reversals.',
    ],
    officialUrl: 'https://www.fondsdesjardins.com/etf/global-macro/',
    officialLabel: 'Desjardins (DGLM)',
  },

  btccb: {
    yahooSymbol: 'BTCC-B.TO',
    hubCategoryId: 'crypto',
    badge: 'Crypto & digital assets',
    h1Title: 'BTCC-B.TO - Purpose Bitcoin ETF',
    displayTicker: 'BTCC.B',
    issuer: 'Purpose Investments',
    inception: 'Feb 2021',
    addedToSite: '2026-04-17',
    structure: 'Spot Bitcoin',
    mer: '1.0%',
    aum: '~$1.5B+ CAD',
    pageTitle: 'BTCC-B.TO ETF - Alpha Stacking',
    description: 'Purpose Bitcoin ETF, CAD unhedged units (BTCC-B.TO): physically settled spot Bitcoin.',
    contentFormat: 'html',
    lede:
      'BTCC-B is Purpose’s CAD unhedged unit class of the first Canadian spot Bitcoin ETF: direct Bitcoin custody in cold storage, priced in Canadian dollars.',
    strategyParas: [
      'BTCC-B holds spot BTC with standard custodial procedures for Canadian crypto ETFs. Key risks are cold-storage operations, regulatory changes affecting crypto ETFs, and tracking differences when creation baskets include cash or proxies.',
      'CAD unhedged means your P&L mixes bitcoin beta with CAD/USD moves versus a globally USD-priced coin. Compare to Purpose’s USD unit class if you want cleaner USD BTC exposure from Canada.',
    ],
    pedigreeParas: ped(
      `Purpose listed Canada’s first spot bitcoin ETF; BTCC still clears size with real custodians, not a garage experiment.`,
      `Independent of the big banks: faster product moves, fewer implicit balance-sheet backstops. Re-read custodian and insurance lines when they update filings.`,
    ),
    outperfParas: [
      'Outperforms in a full <strong>bitcoin liquidity cycle</strong>: halving narratives, ETF inflows, handoffs from tight macro into risk-on, when system leverage is tame and futures basis behaves.',
      'Underperforms at equity-crash severity when <strong>macro and crypto leverage unwind together</strong>; favorable tape is sustained bid for BTC with functioning banking rails, not every speculative rip.',
    ],
    officialUrl: 'https://www.purposeinvest.com/funds/purpose-bitcoin-etf',
    officialLabel: 'Purpose Investments',
  },

  hsu: {
    yahooSymbol: 'HSU.TO',
    betaBenchmarkSymbol: 'SPY',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs (advanced)',
    h1Title: 'HSU.TO - BetaPro S&P 500 2x Daily Bull ETF',
    displayTicker: 'HSU',
    issuer: 'Global X Investments Canada',
    inception: 'Jun 17, 2008',
    addedToSite: '2026-04-25',
    structure: '2x daily S&P 500 leverage',
    mer: '1.50%',
    aum: '~$170M CAD',
    pageTitle: 'HSU.TO ETF - Alpha Stacking',
    description: 'BetaPro S&P 500 2x Daily Bull ETF (HSU.TO).',
    contentFormat: 'html',
    lede:
      'HSU is Global X Canada’s daily-reset leveraged S&P 500 sleeve, targeting about 2x the index’s one-day move before fees and hedging costs.',
    strategyParas: [
      'HSU uses derivatives and financing tools to target roughly 200% of the S&P 500 on a daily basis. The daily reset matters: multi-day outcomes can diverge materially from 2x simple index return, especially in volatile, mean-reverting tape.',
      'The fund is CAD listed and historically includes currency-hedging mechanics in its structure; compounding drag, financing spread, and path dependence are the core drivers to monitor versus a plain broad-market ETF.',
    ],
    pedigreeParas: fb.GLOBAL_X_INVESTMENTS_CANADA_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms in <strong>persistent uptrends with contained volatility</strong>, when daily compounding can reinforce directional gains and 2x exposure captures strong beta environments.',
      'Underperforms in <strong>choppy, high-volatility ranges</strong> because path dependence and volatility drag accumulate quickly.',
    ],
    officialUrl: 'https://www.globalx.ca/product/HSU',
    officialLabel: 'Global X Canada (HSU)',
  },

  hqu: {
    // HQU was renamed to QQU on the TSX. Yahoo keeps the current QQU.TO series.
    yahooSymbol: 'QQU.TO',
    betaBenchmarkSymbol: 'QQQ',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs (advanced)',
    h1Title: 'QQU.TO - BetaPro NASDAQ-100 2x Daily Bull ETF',
    displayTicker: 'QQU',
    issuer: 'Global X Investments Canada',
    inception: 'Jan 8, 2010',
    addedToSite: '2026-04-25',
    structure: '2x daily Nasdaq-100 leverage',
    mer: '1.44%',
    aum: '~$400M CAD',
    pageTitle: 'QQU.TO ETF - Alpha Stacking',
    description: 'BetaPro NASDAQ-100 2x Daily Bull ETF (QQU.TO, formerly HQU.TO).',
    contentFormat: 'html',
    lede:
      'QQU, formerly HQU, is a daily-reset 2x Nasdaq-100 exposure sleeve in Canada, designed for tactical growth-beta positioning rather than long-horizon buy-and-hold allocation.',
    strategyParas: [
      'The fund aims for roughly two times the NASDAQ-100 daily return before fees. As with all daily leveraged ETFs, realized multi-day performance depends on sequence of returns, volatility, and rebalance math, not just start-to-end index change.',
      'Because the index is tech-heavy and duration-sensitive, QQU’s risk profile is tightly linked to rates environment, mega-cap concentration, and momentum persistence. Position sizing and holding period discipline matter more than ticker selection alone.',
    ],
    pedigreeParas: fb.GLOBAL_X_INVESTMENTS_CANADA_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms in <strong>sustained risk-on growth phases</strong> where Nasdaq leadership is broad enough to offset daily leverage costs and volatility stays manageable.',
      'Underperforms in <strong>violent rotations and chop</strong>, where reversal-driven compounding drag can erode returns quickly.',
    ],
    officialUrl: 'https://www.globalx.ca/product/hqu',
    officialLabel: 'Global X Canada (QQU)',
  },

  ussl: {
    yahooSymbol: 'USSL.TO',
    betaBenchmarkSymbol: 'SPY',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs (advanced)',
    h1Title: 'USSL.TO - Global X Enhanced S&P 500 Index ETF',
    displayTicker: 'USSL',
    issuer: 'Global X Investments Canada',
    inception: 'May 21, 2024',
    addedToSite: '2026-04-25',
    structure: '1.25x S&P 500 enhanced beta',
    mer: '0.50%',
    aum: '~$250M CAD',
    pageTitle: 'USSL.TO ETF - Alpha Stacking',
    description: 'Global X Enhanced S&P 500 Index ETF (USSL.TO).',
    contentFormat: 'html',
    lede:
      'USSL targets roughly 1.25x S&P 500 exposure in a Canadian-listed wrapper, aiming for enhanced beta with lower leverage than classic 2x daily products.',
    strategyParas: [
      'USSL uses leverage tools to target about 125% of S&P 500 performance, net of expenses. The lower multiplier reduces volatility drag versus 2x products, but compounding effects still matter.',
      'Investors should still treat it as a leveraged instrument: financing cost, path dependence, and market-gap risk remain central. It sits between plain beta and high-octane tactical leverage in the implementation spectrum.',
    ],
    pedigreeParas: fb.GLOBAL_X_INVESTMENTS_CANADA_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms in <strong>steady equity uptrends</strong> where enhanced beta compounds with limited volatility interruption, giving a cleaner participation profile than 2x leverage.',
      'Underperforms in sideways chop and <strong>abrupt drawdowns</strong> that damage realized compounding.',
    ],
    officialUrl: 'https://www.globalx.ca/product/ussl',
    officialLabel: 'Global X Canada (USSL)',
  },

  qqql: {
    yahooSymbol: 'QQQL.TO',
    betaBenchmarkSymbol: 'QQQ',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs (advanced)',
    h1Title: 'QQQL.TO - Global X Enhanced NASDAQ-100 Index ETF',
    displayTicker: 'QQQL',
    issuer: 'Global X Investments Canada',
    inception: 'May 21, 2024',
    addedToSite: '2026-04-25',
    structure: '1.25x Nasdaq-100 enhanced beta',
    mer: '0.50%',
    aum: '~$180M CAD',
    pageTitle: 'QQQL.TO ETF - Alpha Stacking',
    description: 'Global X Enhanced NASDAQ-100 Index ETF (QQQL.TO).',
    contentFormat: 'html',
    lede:
      'QQQL is a Canadian-listed enhanced-beta Nasdaq sleeve targeting about 1.25x index exposure, positioned between plain QQQ-style beta and 2x daily leverage.',
    strategyParas: [
      'The product seeks to replicate approximately 125% of NASDAQ-100 performance using permitted leverage tools. That lower multiplier can be more implementation-friendly than 2x structures, but it is still path-dependent leveraged exposure.',
      'Given Nasdaq concentration, results are sensitive to mega-cap tech leadership, rates shocks, and momentum persistence. In practice, the main risk control is sizing and holding discipline, not the reduced leverage multiple alone.',
    ],
    pedigreeParas: fb.GLOBAL_X_INVESTMENTS_CANADA_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms when <strong>growth leadership trends persist</strong> and volatility remains moderate, allowing enhanced beta to compound on the right side of momentum.',
      'Underperforms fastest in <strong>reversal-heavy markets</strong> or sharp risk-off rotations out of mega-cap tech.',
    ],
    officialUrl: 'https://www.globalx.ca/product/qqql',
    officialLabel: 'Global X Canada (QQQL)',
  },

  heql: {
    yahooSymbol: 'HEQL.TO',
    hubCategoryId: 'leveraged-equity',
    badge: 'Leveraged equity ETFs (advanced)',
    h1Title: 'HEQL.TO - Global X Enhanced All-Equity Asset Allocation ETF',
    displayTicker: 'HEQL',
    issuer: 'Global X Investments Canada',
    inception: 'Oct 10, 2023',
    addedToSite: '2026-04-25',
    structure: '1.25x global all-equity allocation',
    mer: '0.45%',
    aum: '~$19M CAD',
    pageTitle: 'HEQL.TO ETF - Alpha Stacking',
    description: 'Global X Enhanced All-Equity Asset Allocation ETF (HEQL.TO).',
    contentFormat: 'html',
    lede:
      'HEQL is a Canadian-listed enhanced all-equity allocation sleeve that targets roughly 125% exposure to a diversified global equity mix through a fund-of-funds structure.',
    strategyParas: [
      'HEQL primarily holds diversified equity ETFs and employs cash borrowing to maintain a leverage ratio near 125%. It sits between plain all-equity beta and higher-volatility daily-reset leverage products.',
      'Because the fund is a leveraged fund-of-funds, realized outcomes depend on underlying regional allocations, financing cost, and equity volatility path. Monthly distributions and rebalancing inside underlying sleeves can also shape return cadence relative to a single-index benchmark.',
    ],
    pedigreeParas: fb.GLOBAL_X_INVESTMENTS_CANADA_PEDIGREE_PARAS_HTML,
    outperfParas: [
      'Outperforms in <strong>steady, broad global equity uptrends</strong> where moderate leverage can compound without frequent volatility shocks. The structure is built to monetize persistent beta participation rather than short-term tactical timing.',
      'Underperforms in <strong>choppy, reversal-heavy markets</strong> where financing and compounding drag can erode excess return. Best conditions are durable risk-on tapes with healthy breadth across U.S., international, and emerging equity sleeves.',
    ],
    officialUrl: 'https://www.globalx.ca/product/heql',
    officialLabel: 'Global X Canada (HEQL)',
  },

  ethxb: {
    yahooSymbol: 'ETHX-B.TO',
    hubCategoryId: 'crypto',
    badge: 'Crypto & digital assets',
    h1Title: 'ETHX-B.TO - CI Galaxy Ethereum ETF',
    displayTicker: 'ETHX.B',
    issuer: 'CI Global Asset Management',
    inception: 'Apr 2021',
    addedToSite: '2026-04-17',
    structure: 'Spot Ether',
    mer: '0.7%',
    aum: '~$650M CAD',
    pageTitle: 'ETHX-B.TO ETF - Alpha Stacking',
    description: 'CI Galaxy Ethereum ETF, CAD unhedged units (ETHX-B.TO): physically settled spot Ether.',
    contentFormat: 'html',
    lede:
      'ETHX-B holds spot Ether in custody: CI and Galaxy’s Canadian-listed sleeve with a competitive fee versus many alt ETH wrappers.',
    strategyParas: [
      'ETHX-B is plain spot ETH in a regulated wrapper. Staking yield and restaking loops are generally not part of the portfolio until prospectuses explicitly allow them; your return is price plus frictions, not validator cash flows.',
      'Ether trades as a high-beta liquidity asset with protocol-specific catalysts (upgrade timelines, ETF flows, L2 competition); CAD unhedged units add FX noise versus globally USD-denominated spot references.',
    ],
    pedigreeParas: ped(
      `CI Global Asset Management is one of Canada’s largest ETF and mutual fund manufacturers; pairing with Galaxy Digital brings crypto-native trading and custody expertise into CI’s compliance and distribution machine.`,
      `CI Financial Corp. reporting gives consolidated scale, large enough for institutional custodians and tight primary markets on a ~$650M sleeve, even if crypto AUM is a fraction of CI’s total book.`,
    ),
    outperfParas: [
      'Outperforms when ETH captures <strong>speculative liquidity</strong> plus idiosyncratic upgrades, fee burns, L2 adoption, institutional on-chain narratives, without a simultaneous deleveraging in stablecoins or centralized venues.',
      'Underperforms at bitcoin-crash severity when <strong>funding markets break</strong>; favorable tape is orderly crypto credit with rising on-chain usage, not every macro risk-on day.',
    ],
    officialUrl: 'https://funds.cifinancial.com/en/funds/alternative_investments/CIGalaxyEthereumETF.html',
    officialLabel: 'CI Galaxy Ethereum ETF',
  },


  hdge: {
    yahooSymbol: 'HDGE.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'HDGE.TO - Accelerate Absolute Return Fund',
    displayTicker: 'HDGE / HDGE.U',
    issuer: 'Accelerate Financial Technologies Inc.',
    issuerRole: 'manager',
    inception: 'May 10, 2019',
    addedToSite: '2026-05-03',
    structure: 'Alternative (long/short equity)',
    mer: '3.95%',
    aum: '~$105M CAD',
    pageTitle: 'HDGE.TO ETF - Alpha Stacking',
    description:
      'Accelerate Absolute Return Fund (HDGE.TO): strategy, manager background, and long/short market environment context.',
    contentFormat: 'html',
    lede: fb.HDGE_LEDE_HTML,
    strategyParas: fb.HDGE_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.HDGE_PEDIGREE_PARAS_HTML,
    outperfParas: fb.HDGE_OUTPERF_PARAS_HTML,
    officialUrl: 'https://accelerateshares.com/investment-solutions/hdge/',
    officialLabel: 'HDGE.TO official page',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'HDGE.TO is Accelerate’s quantitative long/short North American equity sleeve: ranked longs and shorts with material short exposure, scored like other long/short equity vehicles versus SPY net of costs.'
        ),
      },
    },
  },

  pfmn: {
    yahooSymbol: 'PFMN.TO',
    hubCategoryId: 'long-short',
    badge: 'Long/short',
    h1Title: 'PFMN.TO - Picton Mahoney Fortified Market Neutral Alternative Fund ETF',
    displayTicker: 'PFMN',
    issuer: 'Picton Mahoney Asset Management',
    issuerRole: 'manager',
    inception: 'July 16, 2019',
    addedToSite: '2026-05-03',
    mer: '1.25%',
    aum: '~$58M CAD',
    pageTitle: 'PFMN.TO ETF - Alpha Stacking',
    description:
      'Picton Mahoney Fortified Market Neutral Alternative Fund ETF (PFMN.TO): strategy, Picton pedigree, and environment context.',
    contentFormat: 'html',
    lede: fb.PFMN_LEDE_HTML,
    strategyParas: fb.PFMN_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.PFMN_PEDIGREE_PARAS_HTML,
    outperfParas: fb.PFMN_OUTPERF_PARAS_HTML,
    officialUrl:
      'https://casl.pictonmahoney.com/en/Solutions/Fortified-Alternative-Funds-Solutions.aspx',
    officialLabel: 'Picton Mahoney (Fortified alternatives, PFMN)',
    efficiency: {
      capital: {
        tooltip: capitalEfficiencyTooltip(
          'PFMN.TO is Picton’s Fortified market-neutral long/short equity sleeve: paired longs and shorts designed for low net beta versus broad Canadian equities.'
        ),
      },
    },
  },

  arb: {
    yahooSymbol: 'ARB.TO',
    hubCategoryId: 'arbitrage',
    badge: 'Arbitrage',
    h1Title: 'ARB.TO - Accelerate Arbitrage Fund',
    displayTicker: 'ARB',
    issuer: 'Accelerate Financial Technologies Inc.',
    issuerRole: 'manager',
    inception: 'April 7, 2020',
    addedToSite: '2026-05-03',
    structure: 'Alternative (merger / SPAC arbitrage)',
    mer: '1.0%',
    aum: '~$195M CAD',
    pageTitle: 'ARB.TO ETF - Alpha Stacking',
    description:
      'Accelerate Arbitrage Fund (ARB.TO): merger arbitrage strategy, Accelerate pedigree, and deal-market context.',
    contentFormat: 'html',
    lede: fb.ARB_LEDE_HTML,
    strategyParas: fb.ARB_STRATEGY_PARAS_HTML,
    pedigreeParas: fb.ARB_PEDIGREE_PARAS_HTML,
    outperfParas: fb.ARB_OUTPERF_PARAS_HTML,
    officialUrl: 'https://accelerateshares.com/investment-solutions/arb/',
    officialLabel: 'ARB.TO official page',
    efficiency: {
      alpha: {
        tooltip: alphaEfficiencyUnstackedTooltip(
          'ARB.TO is Accelerate’s merger and SPAC arbitrage sleeve: deal-target longs with acquirer or related hedges, event-driven returns rather than broad equity beta.'
        ),
      },
    },
  },
}
