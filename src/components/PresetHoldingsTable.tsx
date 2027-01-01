import Link from 'next/link'
import type { RatedHolding } from '@/lib/presets'
import {
  getPortfolioProxyEtfNav,
  type PortfolioUsEtfHubBase,
} from '@/lib/portfolioProxyEtfNav'
import styles from './PresetHoldingsTable.module.css'

interface PresetHoldingsTableProps {
  holdings: RatedHolding[]
  portfolioPath: string
  weightedBeta: number | null
  estimatedDistributionYieldPct?: number
  distributionYieldAsOf?: string
  /** When set, shows “Copy portfolio to builder” on the same row as weighted beta, right-aligned. */
  copyBuilderHref?: string
  /** Keeps US-listed holdings inside the current regional ETF hub. */
  usEtfHubBase: PortfolioUsEtfHubBase
}

export default function PresetHoldingsTable({
  holdings,
  portfolioPath,
  weightedBeta,
  estimatedDistributionYieldPct,
  distributionYieldAsOf,
  copyBuilderHref,
  usEtfHubBase,
}: PresetHoldingsTableProps) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Ticker</th>
            <th>Weight</th>
            <th>Beta</th>
            <th>Notes</th>
          </tr>
        </thead>
        <tbody>
          {holdings.map((h) => {
            const nav = getPortfolioProxyEtfNav(h.ticker, usEtfHubBase)
            const rowId = `holding-${h.ticker}`
            return (
              <tr key={h.ticker} id={rowId}>
                <td className={styles.ticker}>
                  {nav?.external ? (
                    <a
                      href={nav.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={styles.tickerLink}
                    >
                      {h.ticker}
                    </a>
                  ) : nav ? (
                    <Link
                      href={{ pathname: nav.href, query: { from: `${portfolioPath}#${rowId}` } }}
                      className={styles.tickerLink}
                    >
                      {h.ticker}
                    </Link>
                  ) : (
                    h.ticker
                  )}
                </td>
                <td>{h.weightPct}%</td>
                <td>{h.beta?.toFixed(2) ?? 'N/A'}</td>
                <td className={styles.blurb}>{h.blurb}</td>
              </tr>
            )
          })}
        </tbody>
      </table>
      <div className={styles.summaryRow}>
        <div className={styles.summaryText}>
          <p className={styles.betaRowText}>
            Weighted portfolio beta (approx.): <strong>{weightedBeta?.toFixed(2) ?? 'N/A'}</strong>
          </p>
          {estimatedDistributionYieldPct != null ? (
            <p className={styles.betaRowText}>
              Estimated portfolio distribution yield: <strong>{estimatedDistributionYieldPct.toFixed(2)}%</strong>
              {distributionYieldAsOf ? `, weighted as of ${distributionYieldAsOf}` : ''}
            </p>
          ) : null}
        </div>
        {copyBuilderHref ? (
          <Link className={styles.copyBuilderLink} href={copyBuilderHref}>
            Copy portfolio to builder →
          </Link>
        ) : null}
      </div>
    </div>
  )
}
