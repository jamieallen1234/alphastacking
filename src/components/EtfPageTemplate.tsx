import { Suspense, type ReactNode } from 'react'
import Link from 'next/link'
import EtfBackLink from '@/components/EtfBackLink'
import Nav from '@/components/Nav'
import Footer from '@/components/Footer'
import EtfPageHubNav from '@/components/EtfPageHubNav'
import EtfChartPanel from '@/components/EtfChartPanel'
import type { EtfChartPayload } from '@/lib/getCachedEtfChart'
import styles from './EtfPageTemplate.module.css'

export { styles as etfPageStyles }
export type EtfPageStyles = typeof styles

export type EtfPageHubBase = '/us-etfs' | '/ca/etfs' | '/ca/us-etfs'

/** Meta rows: ticker, issuer and inception, then category, market sensitivity, fees and assets. */
export type EtfPageMeta = {
  ticker: string
  issuerOrManager: string
  /** Defaults to Issuer (use Manager for some CA alts). */
  issuerRole?: 'issuer' | 'manager'
  inception: string
  mer: string
  aum: string
  structure?: string
  structureLabel?: string
  structureStartsNewRow?: boolean
  beta: string
  spyCorrelation: string
}

export type EtfPageTemplateProps = {
  variant: 'us' | 'ca'
  hubBase: EtfPageHubBase
  hubCategoryId: string
  badge: string
  heading: string
  lede: ReactNode
  meta: EtfPageMeta
  chart: {
    /** e.g. `MATE` or `HDGE.TO` — used in “{label} {headingLabel}” */
    displayLabel: string
    /** Defaults to “price history”. Use “total return” for income-heavy ETFs. */
    headingLabel?: string
    yahooSymbol: string
    payload: EtfChartPayload
  }
  /** Optional block rendered directly under the meta line (e.g. efficiency badges). */
  metaExtras?: ReactNode
  /** Humanized similarity-tag labels, rendered as chips under the meta line. */
  tagChips?: string[]
  /** When true, `lede` is a trusted HTML string (inline tags only). */
  ledeHtml?: boolean
  /** Optional content directly above the chart. */
  beforeChart?: ReactNode
  /** Optional note directly under the chart (e.g. model-portfolio proxy). */
  belowChart?: ReactNode
  children: ReactNode
}

export default function EtfPageTemplate({
  variant,
  hubBase,
  hubCategoryId,
  badge,
  heading,
  lede,
  meta,
  chart,
  metaExtras,
  tagChips,
  ledeHtml,
  beforeChart,
  belowChart,
  children,
}: EtfPageTemplateProps) {
  const issuerLabel = meta.issuerRole === 'manager' ? 'Manager' : 'Issuer'
  const splitMetaRows = meta.structureStartsNewRow && meta.structure != null && meta.structure !== ''
  const hubHref = `${hubBase}#${hubCategoryId}`
  const marketMetrics = (
    <li className={styles.marketMetrics}>
      <span>
        <strong>Beta:</strong> {meta.beta}
      </span>
      <span title="One-year correlation of daily returns with SPY in the listing currency">
        <strong>SPY correlation:</strong> {meta.spyCorrelation}
      </span>
    </li>
  )

  return (
    <main className={styles.main}>
      <Nav />
      <section className={styles.section}>
        <EtfPageHubNav variant={variant} />
        <Suspense fallback={<Link href={hubHref} className={styles.back}>← ETFs</Link>}>
          <EtfBackLink hubHref={hubHref} className={styles.back} />
        </Suspense>
        <div className={styles.badgeRow}>
          <span className={styles.badge}>{badge}</span>
          {tagChips && tagChips.length > 0 ? (
            <div className={styles.tagChips}>
              {tagChips.map((t) => (
                <span key={t} className={styles.tagChip}>
                  {t}
                </span>
              ))}
            </div>
          ) : null}
        </div>
        <h1 className={styles.heading}>{heading}</h1>
        {ledeHtml && typeof lede === 'string' ? (
          <p className={styles.lede} dangerouslySetInnerHTML={{ __html: lede }} />
        ) : (
          <p className={styles.lede}>{lede}</p>
        )}

        {splitMetaRows ? (
          <>
            <ul className={`${styles.meta} ${styles.metaRowTop}`}>
              <li>
                <strong>Ticker:</strong> {meta.ticker}
              </li>
              <li>
                <strong>{issuerLabel}:</strong> {meta.issuerOrManager}
              </li>
              <li>
                <strong>Inception:</strong> {meta.inception}
              </li>
            </ul>
            <ul className={styles.meta}>
              <li>
                <strong>{meta.structureLabel ?? 'Structure'}:</strong>
                {' '}
                {meta.structure}
              </li>
              {marketMetrics}
              <li>
                <strong>MER:</strong> {meta.mer}
              </li>
              <li>
                <strong>AUM:</strong> {meta.aum}
              </li>
            </ul>
          </>
        ) : (
          <ul className={styles.meta}>
            <li>
              <strong>Ticker:</strong> {meta.ticker}
            </li>
            <li>
              <strong>{issuerLabel}:</strong> {meta.issuerOrManager}
            </li>
            <li>
              <strong>Inception:</strong> {meta.inception}
            </li>
            {meta.structure ? (
              <li>
                <strong>{meta.structureLabel ?? 'Structure'}:</strong>
                {' '}
                {meta.structure}
              </li>
            ) : null}
            {marketMetrics}
            <li>
              <strong>MER:</strong> {meta.mer}
            </li>
            <li>
              <strong>AUM:</strong> {meta.aum}
            </li>
          </ul>
        )}
        {metaExtras}
        {beforeChart}

        <h2 className={styles.chartHeading}>{chart.displayLabel} {chart.headingLabel ?? 'price history'}</h2>
        <EtfChartPanel symbol={chart.yahooSymbol} initialPayload={chart.payload} />
        {belowChart}

        {children}
      </section>
      <Footer />
    </main>
  )
}
