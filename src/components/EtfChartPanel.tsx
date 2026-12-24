'use client'

import { useState } from 'react'
import ReturnLineChart from '@/components/ReturnLineChart'
import type { EtfChartPayload } from '@/lib/getCachedEtfChart'
import type { YahooRange } from '@/lib/yahooFinance'
import styles from './EtfChartPanel.module.css'

const RANGES: { range: YahooRange; label: string }[] = [
  { range: '1mo', label: '1M' },
  { range: 'ytd', label: 'YTD' },
  { range: '1y', label: '1Y' },
  { range: '2y', label: '2Y' },
  { range: '3y', label: '3Y' },
  { range: '5y', label: '5Y' },
  { range: 'max', label: 'All' },
]

const SEC_PER_CAL_YEAR = 365.25 * 86400

/** Grey out ranges longer than listing history (Yahoo first trade). */
function rangeNotYetAvailable(range: YahooRange, firstListedTsSec: number | null): boolean {
  if (firstListedTsSec == null) return false
  const elapsed = Date.now() / 1000 - firstListedTsSec
  const slack = 14 * 86400
  if (range === '5y') return elapsed + slack < 5 * SEC_PER_CAL_YEAR
  if (range === '3y') return elapsed + slack < 3 * SEC_PER_CAL_YEAR
  if (range === '2y') return elapsed + slack < 2 * SEC_PER_CAL_YEAR
  if (range === '1y') return elapsed + slack < 1 * SEC_PER_CAL_YEAR
  return false
}

interface EtfChartPanelProps {
  /** Yahoo Finance symbol (e.g. MATE, HDGE.TO, ZLB.TO) */
  symbol: string
  initialPayload: EtfChartPayload
}

export default function EtfChartPanel({ symbol, initialPayload }: EtfChartPanelProps) {
  const [payload, setPayload] = useState(initialPayload)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  async function loadRange(range: YahooRange) {
    if (loading || range === payload.range) return
    setLoading(true)
    setError(null)
    try {
      const qs = new URLSearchParams({ symbol, range })
      const res = await fetch(`/api/etf-chart?${qs}`, { cache: 'no-store' })
      const data = (await res.json()) as EtfChartPayload & { error?: string }
      if (!res.ok) {
        setError(data.error || 'Could not load chart')
      } else {
        setPayload(data)
      }
    } catch {
      setError('Could not load chart')
    } finally {
      setLoading(false)
    }
  }

  const trClass = payload.totalReturnPercent != null && payload.totalReturnPercent >= 0 ? styles.metricPos : ''
  const sharePrice = payload.valueBasis === 'adjusted-share-price'
  const seriesLabel = sharePrice ? `${payload.symbol} adjusted share price` : payload.symbol
  const lastTimestamp = payload.timestamps.at(-1)
  const chartEndDate = lastTimestamp == null ? null : new Date(lastTimestamp * 1000).toLocaleDateString(
    'en-CA',
    { timeZone: 'America/New_York' }
  )

  return (
    <div className={styles.chartBlock}>
      <div className={styles.chartToolbar}>
        <div className={styles.rangeRow}>
          <span className={styles.rangeLabel}>Range</span>
          {RANGES.map(({ range, label }) => {
            const unavailable = rangeNotYetAvailable(
              range,
              payload.historyStartTsSec ?? payload.firstListedTsSec ?? null
            )
            return (
              <button
                key={range}
                type="button"
                className={`${styles.rangeBtn} ${payload.range === range ? styles.rangeBtnActive : ''}`}
                onClick={() => void loadRange(range)}
                disabled={loading || unavailable}
                title={
                  unavailable
                    ? 'Not enough listing history for this range yet (first Yahoo session).'
                    : undefined
                }
              >
                {label}
              </button>
            )
          })}
        </div>
      </div>
      {error ? <p className={styles.rangeError}>{error}</p> : null}

      <div className={styles.metricsRow}>
        <div>
          <div className={`${styles.metricBig} ${trClass}`}>
            {payload.totalReturnPercent != null
              ? `${payload.totalReturnPercent >= 0 ? '+' : ''}${payload.totalReturnPercent.toFixed(2)}%`
              : '—'}
          </div>
          <div className={styles.metricSub}>
            Total return ({payload.range.toUpperCase()})
            {sharePrice && chartEndDate ? ` · ${payload.chartStartDate} to ${chartEndDate}` : null}
          </div>
        </div>
      </div>

      <div className={styles.legendChartWrap}>
        <div className={styles.legend}>
          <span className={styles.legendSwatch} aria-hidden="true" />
          {seriesLabel}
        </div>
        <ReturnLineChart
          series={[{ values: payload.values, color: 'var(--color-gold)', label: seriesLabel }]}
          timestampsSec={payload.timestamps}
          sharePrice={sharePrice}
          ariaLabel={`${seriesLabel} over time`}
          chartCurrency={
            symbol.toUpperCase().endsWith('.TO') || symbol.toUpperCase().endsWith('.NE')
              ? 'CAD'
              : 'USD'
          }
        />
      </div>

      <p className={styles.disclaimer}>
        {sharePrice
          ? 'Daily closing price per share, adjusted for splits and distributions by Yahoo Finance. Total return is cumulative for the dates shown.'
          : 'Growth of $10,000 from the first session shown, using Yahoo Finance closes adjusted for splits and distributions.'}
        {' '}Educational only.
      </p>
    </div>
  )
}
