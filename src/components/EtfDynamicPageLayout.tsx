import type { ReactNode } from 'react'
import Link from 'next/link'
import EtfPageTemplate, { etfPageStyles as styles } from '@/components/EtfPageTemplate'
import EtfPageDisclaimers from '@/components/EtfPageDisclaimers'
import EtfPortfolioPairings from '@/components/EtfPortfolioPairings'
import BreadcrumbJsonLd from '@/components/BreadcrumbJsonLd'
import type { EtfDynamicDef } from '@/lib/etfDynamicRegistryTypes'
import { chartBetaDisplay, etfDisplayName, formatEtfMetric } from '@/lib/etfPageFormat'
import { getEtfHubCategoryRows } from '@/lib/etfCategories'
import { getEtfHubItems } from '@/lib/etfHubData'
import type { EtfChartPayload } from '@/lib/getCachedEtfChart'
import type { EtfPageHubBase } from '@/components/EtfPageTemplate'
import {
  EtfEfficiencyMetaExtras,
  EtfEfficiencyPageFootnotes,
  type EtfEfficiencyGradeLine,
} from '@/components/etfEfficiency/EtfEfficiencyGrades'
import {
  ETF_STACK_EXPOSURE_BY_SLUG,
  capitalEfficiencyMetaLabel,
  stackExposureLineAvailability,
} from '@/lib/etfStackExposureBySlug'
import type { PrimarySimilarityHeadline, SimilarEtfRow } from '@/lib/etfSimilarEtfs'
import { displayTagLabelsForSlug } from '@/lib/etfSimilarityTags'
import type { PortfolioEtfMembership } from '@/lib/portfolioEtfMembership'
import { getStrategyGuideForEtf } from '@/lib/etfStrategyGuide'
import { learnArticlePath, RETURN_STACKING_EXPLAINED_SLUG } from '@/lib/learnArticles'
import { methodologyPath } from '@/lib/siteRegion'

function efficiencyGradeToShow(grade: string | null | undefined): string | null {
  const g = grade?.trim()
  if (!g || g === 'N/A') return null
  return g
}

function buildEfficiencyMetaExtras(def: EtfDynamicDef, chart: EtfChartPayload, slug?: string): ReactNode {
  const eff = def.efficiency
  if (!eff) return undefined
  const lines: EtfEfficiencyGradeLine[] = []
  const stackLines = slug ? stackExposureLineAvailability(slug) : null
  const equityOnlyByCategory = [
    'factor',
    'factor-momentum',
    'factor-value',
    'factor-active',
    'long-short',
    'leveraged-equity',
  ].includes(def.hubCategoryId)
  if (equityOnlyByCategory) {
    const beta = chart.beta1y
    const useAlpha = beta != null && beta < 0.8
    if (useAlpha && eff.alpha) {
      const alphaGrade = efficiencyGradeToShow(eff.alpha.grade)
      if (alphaGrade != null) {
        lines.push({
          label: 'Alpha Efficiency:',
          grade: alphaGrade,
          gradeTone: eff.alpha.gradeTone,
          tooltip: eff.alpha.tooltip,
        })
      }
    }
    if (lines.length === 0 && eff.capital) {
      const capGrade = efficiencyGradeToShow(eff.capital.grade)
      if (capGrade != null) {
        lines.push({
          label: 'Equity Efficiency:',
          grade: capGrade,
          gradeTone: eff.capital.gradeTone,
          tooltip: eff.capital.tooltip,
        })
      }
    }
    if (lines.length === 0 && eff.alpha) {
      const alphaGrade = efficiencyGradeToShow(eff.alpha.grade)
      if (alphaGrade != null) {
        lines.push({
          label: 'Alpha Efficiency:',
          grade: alphaGrade,
          gradeTone: eff.alpha.gradeTone,
          tooltip: eff.alpha.tooltip,
        })
      }
    }
  } else {
    const capGrade = eff.capital ? efficiencyGradeToShow(eff.capital.grade) : null
    if (capGrade != null && eff.capital && (!stackLines || stackLines.hasEquitySleeve)) {
      lines.push({
        label: capitalEfficiencyMetaLabel(slug),
        grade: capGrade,
        gradeTone: eff.capital.gradeTone,
        tooltip: eff.capital.tooltip,
      })
    }
    const alphaGrade = eff.alpha ? efficiencyGradeToShow(eff.alpha.grade) : null
    if (alphaGrade != null && eff.alpha && (!stackLines || stackLines.hasNonEquitySleeve)) {
      lines.push({
        label: 'Alpha Efficiency:',
        grade: alphaGrade,
        gradeTone: eff.alpha.gradeTone,
        tooltip: eff.alpha.tooltip,
      })
    }
    if (eff.stacked) {
      lines.push({
        label: 'Stacked Efficiency:',
        grade: eff.stacked.grade ?? 'N/A',
        gradeTone: eff.stacked.gradeTone,
        tooltip: eff.stacked.tooltip,
      })
    }
  }
  if (lines.length === 0) return undefined
  return <EtfEfficiencyMetaExtras lines={lines} notes={eff.notes} />
}

function buildHoldingsSection(def: EtfDynamicDef, slug?: string): ReactNode {
  const cfg = slug ? ETF_STACK_EXPOSURE_BY_SLUG[slug] : undefined
  const groups = def.topHoldings
    ? [{ label: `Top holdings as of ${def.topHoldings.asOf}`, items: def.topHoldings.items }]
    : [
        { label: 'Base sleeve', items: cfg?.components.filter(c => c.bucket === 'capital') ?? [] },
        { label: 'Stacked sleeve', items: cfg?.components.filter(c => c.bucket === 'alpha') ?? [] },
      ].filter(g => g.items.length > 0)

  if (groups.length === 0) return undefined

  return (
    <div className={styles.holdingsRow}>
      {groups.map((group) => (
        <div key={group.label} className={styles.holdingsGroup}>
          <h3 className={styles.holdingsGroupHeading}>{group.label}</h3>
          <div className={styles.holdingsTableWrap}>
            <table className={styles.holdingsTable}>
              <thead>
                <tr>
                  <th>Asset</th>
                  <th>Weight</th>
                </tr>
              </thead>
              <tbody>
                {group.items.map((c) => (
                  <tr key={c.name}>
                    <td>{c.name}</td>
                    <td className={styles.holdingsWeight}>{c.pct}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  )
}

function PortfolioMembershipSection({
  heading,
  memberships,
  portfolioBase,
}: {
  heading: string
  memberships: PortfolioEtfMembership[]
  portfolioBase: string
}) {
  if (memberships.length === 0) return null

  return (
    <div className={styles.bodySection}>
      <h2>{heading}</h2>
      <div className={styles.portfolioMembershipTableWrap}>
        <table className={styles.portfolioMembershipTable}>
          <thead>
            <tr>
              <th>Portfolio</th>
              <th>Category</th>
              <th>Portfolio rating</th>
              <th>Allocation</th>
            </tr>
          </thead>
          <tbody>
            {memberships.map((portfolio) => (
              <tr key={portfolio.slug}>
                <td>
                  <a href={`${portfolioBase}/${portfolio.slug}`}>{portfolio.title}</a>
                </td>
                <td>{portfolio.category}</td>
                <td>
                  <strong>{portfolio.grade ?? 'Not rated'}</strong>
                </td>
                <td>{portfolio.weightPct}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export interface EtfDynamicPageLayoutProps {
  variant: 'us' | 'ca'
  hubBase: EtfPageHubBase
  def: EtfDynamicDef
  chart: EtfChartPayload
  /** Route slug for stack map (capital vs alpha buckets; equity label when stack has an equity sleeve). */
  slug?: string
  /** Tag-derived similar ETF peers (current ETF score line above, peers below). */
  similarEtfs?: SimilarEtfRow[]
  /** Primary ETF efficiency line (same score priority as peer rows) shown above the list. */
  primarySimilarityHeadline?: PrimarySimilarityHeadline
  /** Live model portfolios that include this ETF as a holding. */
  portfolioMemberships?: PortfolioEtfMembership[]
  /** Canadian model portfolios that include this ETF, shown on Canadian ETF pages. */
  canadianPortfolioMemberships?: PortfolioEtfMembership[]
}

export default function EtfDynamicPageLayout({
  variant,
  hubBase,
  def,
  chart,
  slug,
  similarEtfs,
  primarySimilarityHeadline,
  portfolioMemberships,
  canadianPortfolioMemberships,
}: EtfDynamicPageLayoutProps) {
  const categoryValue = def.structure ?? def.badge
  const tagChips = slug ? displayTagLabelsForSlug(slug, variant) : []
  const isCaHub = hubBase.startsWith('/ca')
  const homePath = isCaHub ? '/ca' : '/'
  const hubLabel = hubBase === '/ca/etfs' ? 'CA ETFs' : 'US ETFs'
  const hubCategory = getEtfHubCategoryRows(variant).find(({ id }) =>
    getEtfHubItems(variant, id).some(item => item.key === slug)
  )
  const strategyGuide = slug ? getStrategyGuideForEtf(slug, def.hubCategoryId) : undefined
  const hasReturnStackingGuide = slug === 'rgbm'
  const portfolioFirst = slug != null && ['sso', 'upro', 'qld', 'tqqq'].includes(slug)
  const usPortfolioSection = portfolioMemberships != null ? (
    <PortfolioMembershipSection
      heading={portfolioFirst
        ? `${isCaHub ? 'US portfolios' : 'Portfolios'} that hold ${def.displayTicker}`
        : `Top ${isCaHub ? 'US ' : ''}portfolios that hold ${def.displayTicker}`}
      memberships={portfolioMemberships}
      portfolioBase={`${isCaHub ? '/ca' : ''}/portfolios`}
    />
  ) : null
  const sourceLinks = [
    { label: def.officialLabel, url: def.officialUrl },
    ...(def.sources ?? []),
  ].filter((source, index, list) => list.findIndex((item) => item.url === source.url) === index)

  return (
    <>
      {slug && (
        <BreadcrumbJsonLd
          items={[
            { name: 'Home', href: homePath },
            { name: hubLabel, href: hubBase },
            { name: def.displayTicker, href: `${hubBase}/${slug}` },
          ]}
        />
      )}
    <EtfPageTemplate
      variant={variant}
      hubBase={hubBase}
      hubCategoryId={hubCategory?.id ?? def.hubCategoryId}
      badge={def.badge}
      heading={def.h1Title}
      lede={def.lede}
      ledeHtml={def.contentFormat === 'html'}
      meta={{
        ticker: def.displayTicker,
        issuerOrManager: def.issuer,
        issuerRole: def.issuerRole,
        inception: def.inception,
        mer: def.mer,
        aum: def.aum,
        structure: categoryValue,
        structureLabel: 'Category',
        structureStartsNewRow: true,
        beta: chartBetaDisplay(chart),
        spyCorrelation: chart.spyCorrelation1y == null ? 'N/A' : formatEtfMetric(chart.spyCorrelation1y),
      }}
      metaExtras={buildEfficiencyMetaExtras(def, chart, slug)}
      tagChips={tagChips}
      chart={{
        displayLabel: def.displayTicker,
        headingLabel: def.chartHeadingLabel,
        yahooSymbol: def.yahooSymbol,
        payload: chart,
      }}
      beforeChart={portfolioFirst ? usPortfolioSection : undefined}
      belowChart={
        def.belowChart ? (
          <p
            className={styles.chartProxyNote}
            dangerouslySetInnerHTML={{ __html: def.belowChart }}
          />
        ) : undefined
      }
    >
      <div className={styles.bodySection}>
        <h2>Strategy</h2>
        {def.strategyParas.map((p, i) =>
          def.contentFormat === 'html' ? (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ) : (
            <p key={i}>{p}</p>
          )
        )}
        {slug === 'caos' ? (
          <p>
            <Link href={`${hubBase}/attr`}>ATTR (Arin Tactical Tail Risk ETF)</Link> is an alternative
            for investors who want <strong>tactical U.S. equity exposure</strong> alongside crash protection.
            ATTR can invest in CAOS and adjusts its own equity exposure as markets fall and recover.
            CAOS pairs S&amp;P 500 options with short-term collateral.
          </p>
        ) : null}
      </div>

      {(() => {
        const holdings = buildHoldingsSection(def, slug)
        return holdings ? (
          <div className={styles.bodySection}>
            <h2>Holdings</h2>
            {holdings}
          </div>
        ) : null
      })()}

      <div className={styles.bodySection}>
        <h2>Manager and Issuer Pedigree</h2>
        {def.pedigreeParas.map((p, i) =>
          def.contentFormat === 'html' ? (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ) : (
            <p key={i}>{p}</p>
          )
        )}
      </div>

      <div className={styles.bodySection}>
        <h2>Outperformance</h2>
        {def.outperfParas.map((p, i) =>
          def.contentFormat === 'html' ? (
            <p key={i} dangerouslySetInnerHTML={{ __html: p }} />
          ) : (
            <p key={i}>{p}</p>
          )
        )}
      </div>
      {strategyGuide ? (
        <div className={styles.bodySection}>
          <h2>Learn the strategy</h2>
          <p>
            Read the{' '}
            <Link href={learnArticlePath(isCaHub, strategyGuide.slug)}>
              {strategyGuide.label} guide
            </Link>{' '}
            for the return driver, failure modes, and how this type of sleeve fits in an alpha
            stacking portfolio.
          </p>
          {hasReturnStackingGuide ? (
            <p>
              For the capital-efficient structure, read{' '}
              <Link href={learnArticlePath(isCaHub, RETURN_STACKING_EXPLAINED_SLUG)}>
                What is return stacking?
              </Link>
            </p>
          ) : null}
        </div>
      ) : null}
      {similarEtfs != null && similarEtfs.length > 0 ? (
        <div className={styles.bodySection}>
          <h2>Similar ETFs</h2>
          <p>
            Correlation compares returns over matching trading intervals with {primarySimilarityHeadline?.shortTicker ?? def.displayTicker} over the past year.
            It requires at least 20 matching returns.
            {def.yahooSymbol === 'GATR' || similarEtfs.some(item => item.ticker === 'GATR')
              ? ' GATR includes its predecessor mutual fund, GATRX, before December 14, 2026.'
              : null}
          </p>
          <div className={styles.similarEtfTableWrap}>
            <table className={styles.similarEtfTable}>
              <thead>
                <tr>
                  <th>Ticker</th>
                  <th>Name</th>
                  <th>Score</th>
                  <th aria-sort="descending">Correlation (1Y) ↓</th>
                  <th>MER</th>
                  <th>AUM</th>
                </tr>
              </thead>
              <tbody>
                {primarySimilarityHeadline != null ? (
                  <tr>
                    <td>
                      <strong>{primarySimilarityHeadline.shortTicker}</strong>
                    </td>
                    <td>{etfDisplayName(def.h1Title)}</td>
                    <td>
                      <strong>{primarySimilarityHeadline.grade}</strong>
                    </td>
                    <td aria-label="Reference ETF">–</td>
                    <td>{def.mer}</td>
                    <td>{def.aum}</td>
                  </tr>
                ) : null}
                {similarEtfs.map((item) => (
                  <tr key={item.slug}>
                    <td>
                      <a href={`${hubBase}/${item.slug}`}>{item.ticker}</a>
                    </td>
                    <td>{etfDisplayName(item.name)}</td>
                    <td>
                      <strong>{item.displayScore}</strong>
                    </td>
                    <td>{item.correlation1y == null ? 'N/A' : formatEtfMetric(item.correlation1y)}</td>
                    <td>{item.mer}</td>
                    <td>{item.aum}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      {def.yahooSymbol !== 'VIRT' && (
        <EtfPortfolioPairings symbol={def.yahooSymbol} isCa={isCaHub} />
      )}
      {portfolioFirst ? null : usPortfolioSection}
      {canadianPortfolioMemberships != null ? (
        <PortfolioMembershipSection
          heading={`Top Canadian portfolios that hold ${def.displayTicker}`}
          memberships={canadianPortfolioMemberships}
          portfolioBase="/ca/portfolios"
        />
      ) : null}

      <div className={styles.bodySection}>
        <h2>Official sources</h2>
        <p>
          Use the issuer and regulatory documents below to verify current holdings, fees, exposure,
          and risk disclosures.
        </p>
        {sourceLinks.map((source) => (
          <p key={source.url}>
            <a href={source.url} target="_blank" rel="noopener noreferrer">
              {source.label}
            </a>
          </p>
        ))}
        <p>
          <Link href={methodologyPath(isCaHub)}>How Alpha Stacking uses source documents and chart data</Link>
        </p>
        <EtfPageDisclaimers />
      </div>
      {def.efficiency?.footnotes != null && def.efficiency.footnotes.length > 0 ? (
        <EtfEfficiencyPageFootnotes paragraphs={def.efficiency.footnotes} />
      ) : null}
    </EtfPageTemplate>
    </>
  )
}
