import { loadRatedHoldings } from '@/lib/getListingBeta'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import PresetIntlChartPanel from '@/components/PresetIntlChartPanel'
import PresetHoldingsTable from '@/components/PresetHoldingsTable'
import { getCachedPresetChart1y } from '@/lib/getCachedPresetChart'
import {
  caPortfolioRoutes,
  getPortfolioCardById,
  type PortfolioRouteDef,
  usPortfolioRoutes,
} from '@/lib/portfolioRoutes'
import {
  CA_ALPHA_STACK_PRESET_ID,
  CA_ALPHA_FLAGSHIP_PRESET_ID,
  CA_PERSONAL_PRESET_ID,
  CA_BOND_ALT_PRESET_ID,
  CA_CORE_BH_PRESET_ID,
  CA_DIVIDENDS_PRESET_ID,
  CA_FACTOR_FCMO_PRESET_ID,
  CA_FACTOR_GROWTH_VALUE_PRESET_ID,
  CA_FOUR_ALPHA_QUADRANTS_PRESET_ID,
  CA_GRANDMAS_PORTFOLIO_PRESET_ID,
  CA_INTL_PRESET_ID,
  CA_LOW_BETA_INCOME_PRESET_ID,
  CA_LOW_CORRELATION_PRESET_ID,
  CA_LIMIT_DRAWDOWNS_PRESET_ID,
  US_LOW_CORRELATION_PRESET_ID,
  US_LIMIT_DRAWDOWNS_PRESET_ID,
  CA_SIXTY_FORTY_PRESET_ID,
  CA_SSO_DGLM_RGBM_ARB_PRESET_ID,
  US_5_4_3_2_1_PRESET_ID,
  US_ADVANCED_PRESET_ID,
  US_ALPHA_STACK_PRESET_ID,
  US_ALPHA_FLAGSHIP_PRESET_ID,
  US_PERSONAL_PRESET_ID,
  US_BOND_ALT_PRESET_ID,
  US_CORE_BH_PRESET_ID,
  US_FACTOR_GROWTH_VALUE_PRESET_ID,
  US_FOUR_ALPHA_QUADRANTS_PRESET_ID,
  US_INTL_PRESET_ID,
  US_SIXTY_FORTY_PRESET_ID,
  US_PREMIA_STACK_PRESET_ID,
  US_LONG_SHORT_EQUITY_PRESET_ID,
  getPresetById,
  weightedBeta,
} from '@/lib/presets'
import { buildExposureSummaryFromPresetHoldings } from '@/lib/exposureSummary'
import { buildPortfolioBuilderPrefillHref } from '@/lib/portfolioBuilderPrefill'
import {
  HOW_TO_BUILD_SLUG,
  learnArticlePath,
  RETURN_STACKING_EXPLAINED_SLUG,
} from '@/lib/learnArticles'
import { resolvePortfolioBenchmark } from '@/lib/computePortfolioChart'
import { portfolioBuilderPath } from '@/lib/siteRegion'
import StrategyPieChart from '@/components/StrategyPieChart'
import { pieConfigForPreset } from '@/lib/strategyPies'
import styles from '@/app/portfolios/PortfoliosPage.module.css'

function PortfolioLearnCue({ backHref }: { backHref: string }) {
  const href = learnArticlePath(backHref.startsWith('/ca/'), HOW_TO_BUILD_SLUG)
  return (
    <p className={styles.detailLearnCue}>
      <Link href={href}>How to read sleeves and model portfolios →</Link>
    </p>
  )
}

function PortfolioDetailContextualCue({ slug }: { slug: string }) {
  if (slug !== 'ca-sso-dglm-rgbm-arb' && slug !== 'ca-alpha-stack') return null
  return (
    <p className={styles.detailLearnCue}>
      Related: <Link href={learnArticlePath(true, 'global-macro')}>Global macro</Link>
      {slug === 'ca-sso-dglm-rgbm-arb' ? (
        <>
          {' and '}
          <Link href={learnArticlePath(true, RETURN_STACKING_EXPLAINED_SLUG)}>
            Return stacking explained
          </Link>
        </>
      ) : null}
    </p>
  )
}

const US_SLUG_TO_PRESET_ID: Record<string, string> = {
  'us-international': US_INTL_PRESET_ID,
  'us-advanced': US_ADVANCED_PRESET_ID,
  'us-core-buy-hold': US_CORE_BH_PRESET_ID,
  'us-factor-growth-value': US_FACTOR_GROWTH_VALUE_PRESET_ID,
  'alpha-stack': US_ALPHA_STACK_PRESET_ID,
  'alpha-flagship': US_ALPHA_FLAGSHIP_PRESET_ID,
  'us-personal': US_PERSONAL_PRESET_ID,
  'us-low-correlation': US_LOW_CORRELATION_PRESET_ID,
  'us-limit-drawdowns': US_LIMIT_DRAWDOWNS_PRESET_ID,
  'premia-stack': US_PREMIA_STACK_PRESET_ID,
  '5-4-3-2-1': US_5_4_3_2_1_PRESET_ID,
  'long-short-equity': US_LONG_SHORT_EQUITY_PRESET_ID,
  'four-alpha-quadrants': US_FOUR_ALPHA_QUADRANTS_PRESET_ID,
  'us-bond-alternative': US_BOND_ALT_PRESET_ID,
  'us-sixty-forty': US_SIXTY_FORTY_PRESET_ID,
}

const CA_SLUG_TO_PRESET_ID: Record<string, string> = {
  'ca-international': CA_INTL_PRESET_ID,
  'ca-core-buy-hold': CA_CORE_BH_PRESET_ID,
  'ca-factor-fcmo': CA_FACTOR_FCMO_PRESET_ID,
  'ca-factor-growth-value': CA_FACTOR_GROWTH_VALUE_PRESET_ID,
  'ca-sso-dglm-rgbm-arb': CA_SSO_DGLM_RGBM_ARB_PRESET_ID,
  'ca-alpha-stack': CA_ALPHA_STACK_PRESET_ID,
  'ca-alpha-flagship': CA_ALPHA_FLAGSHIP_PRESET_ID,
  'ca-personal': CA_PERSONAL_PRESET_ID,
  'ca-four-alpha-quadrants': CA_FOUR_ALPHA_QUADRANTS_PRESET_ID,
  'ca-grandmas-portfolio': CA_GRANDMAS_PORTFOLIO_PRESET_ID,
  'ca-dividends': CA_DIVIDENDS_PRESET_ID,
  'ca-low-beta-income': CA_LOW_BETA_INCOME_PRESET_ID,
  'ca-low-correlation': CA_LOW_CORRELATION_PRESET_ID,
  'ca-limit-drawdowns': CA_LIMIT_DRAWDOWNS_PRESET_ID,
  'ca-bond-alternative': CA_BOND_ALT_PRESET_ID,
  'ca-sixty-forty': CA_SIXTY_FORTY_PRESET_ID,
}

function StubLayout({
  backHref,
  def,
}: {
  backHref: string
  def: PortfolioRouteDef
}) {
  return (
    <main className={styles.main}>
      <Nav />
      <section className={styles.detailSection}>
        <Link href={backHref} className={styles.back}>
          ← Portfolios
        </Link>
        {def.badge ? <span className={styles.detailBadge}>{def.badge}</span> : null}
        <h1 className={styles.detailTitle}>{def.title}</h1>
        <p className={styles.detailLede}>{def.description}</p>
        <PortfolioLearnCue backHref={backHref} />
        <p className={styles.stubNote}>
          Full holdings breakdown and live performance chart are not available for this model yet.
        </p>
      </section>
      <Footer />
    </main>
  )
}

async function LiveLayout({
  backHref,
  def,
  presetId,
}: {
  backHref: string
  def: PortfolioRouteDef
  presetId: string
}) {
  const preset = getPresetById(presetId)
  if (!preset) notFound()

  const siteIsCa = backHref.startsWith('/ca/')

  let chart = null
  let errorMessage: string | null = null
  try {
    chart = await getCachedPresetChart1y(presetId)
  } catch (e) {
    errorMessage = e instanceof Error ? e.message : 'Failed to load chart data'
  }

  const fallbackBenchmark = resolvePortfolioBenchmark({
    benchmarkSymbol: preset.benchmarkSymbol,
    cadDenominated: preset.cadDenominated,
  })
  const chartHeading = `Total return (vs ${chart?.benchmarkLabel ?? fallbackBenchmark.benchmarkLabel})`
  const holdings = await loadRatedHoldings(preset.holdings)
  const wb = weightedBeta(holdings)
  const exposureSummary = buildExposureSummaryFromPresetHoldings(preset.holdings)
  const builderCopyHref = buildPortfolioBuilderPrefillHref(
    portfolioBuilderPath(siteIsCa),
    preset.holdings
  )
  const pieConfig = pieConfigForPreset(def.slug, preset.holdings)

  return (
    <main className={styles.main}>
      <Nav />
      <section className={styles.detailSection}>
        <Link href={backHref} className={styles.back}>
          ← Portfolios
        </Link>
        {def.badge ? <span className={styles.detailBadge}>{def.badge}</span> : null}
        <h1 className={styles.detailTitle}>{def.title}</h1>
        <p className={styles.detailLede}>{def.description}</p>
        <PortfolioLearnCue backHref={backHref} />
        {siteIsCa ? <PortfolioDetailContextualCue slug={def.slug} /> : null}

        <PresetHoldingsTable
          holdings={holdings}
          portfolioPath={`${backHref}/${def.slug}`}
          weightedBeta={wb}
          estimatedDistributionYieldPct={preset.estimatedDistributionYieldPct}
          distributionYieldAsOf={preset.distributionYieldAsOf}
          copyBuilderHref={builderCopyHref}
          usEtfHubBase={siteIsCa ? '/ca/us-etfs' : '/us-etfs'}
        />

        <h2 className={styles.chartHeading}>{chartHeading}</h2>

        {errorMessage ? <div className={styles.errorBox}>{errorMessage}</div> : null}
        {chart && chart.chartStartDate ? (
          <PresetIntlChartPanel
            presetId={presetId}
            initialPayload={chart}
            overlapInceptionYmd={chart.limitingFirstTradeDate}
            weightedBeta={wb}
            exposureSummary={exposureSummary}
            holdings={preset.holdings.map((h) => ({ ticker: h.ticker, weightPct: h.weightPct }))}
          />
        ) : (
          <p className={styles.pageChartDisclaimer}>
            Educational model only — not investment advice. Portfolio beta is the weighted average of the values in the holdings table.
          </p>
        )}

        {pieConfig.slices.length > 0 ? (
          <StrategyPieChart
            slices={pieConfig.slices}
            centerLabel={pieConfig.centerLabel}
            centerSubLabel={pieConfig.centerSubLabel}
          />
        ) : null}
      </section>
      <Footer />
    </main>
  )
}

export interface PortfolioDetailMainProps {
  slug: string
  backHref: string
  /** `us`: `usPortfolioRoutes` only. `ca`: `caPortfolioRoutes` only. */
  routeSet: 'us' | 'ca'
}

/**
 * Model portfolio detail: stubs, US-only placeholders, and live preset charts.
 * Used for `/portfolios/[slug]` (US) and `/ca/portfolios/[slug]` when the slug is a CA route.
 */
export default async function PortfolioDetailMain({ slug, backHref, routeSet }: PortfolioDetailMainProps) {
  if (routeSet === 'us') {
    const def = usPortfolioRoutes.find((r) => r.slug === slug)
    if (!def) notFound()

    if (def.kind === 'stub') {
      return <StubLayout backHref={backHref} def={def} />
    }

    if (def.kind === 'placeholder' && def.sourcePortfolioId) {
      const card = getPortfolioCardById(def.sourcePortfolioId)
      if (!card) notFound()
      return (
        <main className={styles.main}>
          <Nav />
          <section className={styles.detailSection}>
            <Link href={backHref} className={styles.back}>
              ← Portfolios
            </Link>
            <span className={styles.detailBadge}>{card.badge}</span>
            <h1 className={styles.detailTitle}>{card.name}</h1>
            <p className={styles.detailLede}>{card.description}</p>
            <PortfolioLearnCue backHref={backHref} />

            <p className={styles.stubNote}>
              Live weighted chart and full position-level weights will be published here — same
              methodology as our US Multi-Strategy portfolio.
            </p>
          </section>
          <Footer />
        </main>
      )
    }

    const presetId = US_SLUG_TO_PRESET_ID[slug]
    if (!presetId) notFound()

    return <LiveLayout backHref={backHref} def={def} presetId={presetId} />
  }

  const def = caPortfolioRoutes.find((r) => r.slug === slug)
  if (!def) notFound()

  if (def.kind === 'stub') {
    return <StubLayout backHref={backHref} def={def} />
  }

  const presetId = CA_SLUG_TO_PRESET_ID[slug]
  if (!presetId) notFound()

  return <LiveLayout backHref={backHref} def={def} presetId={presetId} />
}
